import { instance, mock, verify, when } from 'ts-mockito';
import { Subscription } from 'rxjs';

import { TaskWithoutResponse } from './task-without-response';
import { RawMessage } from '../../../types';
import { OutboundMessageTypes } from '../../../constants';
import { IChannel } from '../i-channel';

describe('TaskWithoutResponse', () => {
  let subject: TaskWithoutResponse;
  let message: RawMessage<OutboundMessageTypes>;
  let channelMock: IChannel;
  let subscription: Subscription;

  beforeEach(() => {
    message = {} as RawMessage<OutboundMessageTypes>;
    channelMock = mock<IChannel>();
    when(channelMock.sendMessage(message)).thenResolve();
    subscription = new Subscription();
    subject = new TaskWithoutResponse(message);
  });

  afterEach(() => {
    subscription.unsubscribe();
  });

  it('should not send message before subscriber subscribes', () => {
    subject.execute(instance(channelMock));
    verify(channelMock.sendMessage(message)).never();
  });

  it('should send message on execute', () => {
    subscription.add(subject.execute(instance(channelMock)).subscribe());
    verify(channelMock.sendMessage(message)).once();
  });

  it('should complete result on discard', () => {
    const onComplete = vi.fn();
    subscription.add(
      subject.result.subscribe({
        complete: onComplete,
      })
    );
    subject.discard();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('should re-send message on second execute if no result has been received', async () => {
    let resolveHandler: () => void;
    const promise = new Promise<void>((resolve) => {
      resolveHandler = resolve;
    });

    when(channelMock.sendMessage(message))
      .thenCall(() => promise)
      .thenResolve();
    const completed = new Promise<void>((resolve) => {
      subscription.add(
        subject.result.subscribe({
          complete: () => {
            resolveHandler();
            resolve();
          },
        })
      );
    });
    subscription.add(subject.execute(instance(channelMock)).subscribe());
    subscription.add(subject.execute(instance(channelMock)).subscribe());
    await completed;
    verify(channelMock.sendMessage(message)).twice();
  });
});
