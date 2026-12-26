module.exports = {
  displayName: 'node-examples',
  testEnvironment: 'node',
  transform: {
    '^.+\\.[tj]s$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
  moduleNameMapper: {
    // keep in sync with 'paths' in tsconfig.base.json
    '^rxpoweredup$': '<rootDir>/../../../lib/rxpoweredup/src/index.ts',
  },
  coverageDirectory: '../../../coverage/apps/examples/node',
};
