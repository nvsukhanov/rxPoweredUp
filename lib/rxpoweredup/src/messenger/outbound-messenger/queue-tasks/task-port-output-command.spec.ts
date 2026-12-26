import { anything, instance, mock, verify, when } from 'ts-mockito';
import { firstValueFrom } from 'rxjs';

import { PortOutputCommandTaskState, TaskPortOutputCommand } from './task-port-output-command';
import { RawPortOutputCommandMessage } from '../../../types';
import { PortCommandExecutionStatus } from '../../../hub';
import { IChannel } from '../i-channel';

describe('TaskPortOutputCommand', () => {
  let message: RawPortOutputCommandMessage;
  let portId: number;
  let subject: TaskPortOutputCommand;

  beforeEach(() => {
    portId = Symbol() as unknown as number;
    message = {
      portId,
      waitForFeedback: true,
    } as RawPortOutputCommandMessage;
    subject = new TaskPortOutputCommand(message);
  });

  describe('portId', () => {
    it('should return portId', () => {
      expect(subject.portId).toBe(portId);
    });
  });

  describe('state', () => {
    it('should return pending', () => {
      expect(subject.state).toBe(PortOutputCommandTaskState.pending);
    });

    it('should return waitingForResponse', () => {
      subject.state = PortOutputCommandTaskState.waitingForResponse;
      expect(subject.state).toBe(PortOutputCommandTaskState.waitingForResponse);
    });

    it('should return inProgress', () => {
      subject.state = PortOutputCommandTaskState.waitingForResponse;
      subject.state = PortOutputCommandTaskState.inProgress;
      expect(subject.state).toBe(PortOutputCommandTaskState.inProgress);
    });

    it('should throw error when invalid state transition', () => {
      subject.state = PortOutputCommandTaskState.waitingForResponse;
      expect(() => (subject.state = PortOutputCommandTaskState.pending)).toThrow();
    });
  });

  describe('discard', () => {
    it('should complete result', () => {
      const onComplete = vi.fn();
      subject.result.subscribe({
        complete: onComplete,
      });
      subject.discard();
      expect(onComplete).toHaveBeenCalledTimes(1);
    });
  });

  describe('emitError', () => {
    it('should emit error', async () => {
      const error = new Error();
      const result = firstValueFrom(subject.result);
      subject.emitError(error);
      await expect(result).rejects.toBe(error);
    });
  });

  describe('setExecutionStatus', () => {
    it('should emit status', async () => {
      const status = Symbol() as unknown as number;
      const result = firstValueFrom(subject.result);
      subject.setExecutionStatus(status);
      expect(await result).toBe(status);
    });

    [
      PortCommandExecutionStatus.discarded,
      PortCommandExecutionStatus.executionError,
      PortCommandExecutionStatus.completed,
    ].forEach((status) => {
      it(`should complete result when terminal status ${PortCommandExecutionStatus[status]} is reached`, () => {
        const onComplete = vi.fn();
        subject.result.subscribe({
          complete: onComplete,
        });
        subject.setExecutionStatus(status);
        expect(onComplete).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('execute', () => {
    it('should send message to channel when subscribed', async () => {
      const channelMock = mock<IChannel>();
      when(channelMock.sendMessage(message, anything())).thenResolve();
      const e = subject.execute(instance(channelMock));
      verify(channelMock.sendMessage(message, anything())).never();
      const executed = firstValueFrom(e);
      subject.setExecutionStatus(PortCommandExecutionStatus.inProgress);
      await executed;
      verify(channelMock.sendMessage(message, anything())).once();
    });
  });
});
