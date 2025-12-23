module.exports = {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/app/renderer/$1',
        '^@components/(.*)$': '<rootDir>/app/renderer/components/$1',
        '^@pages/(.*)$': '<rootDir>/app/renderer/pages/$1',
        '^@context/(.*)$': '<rootDir>/app/renderer/context/$1'
    },
    testMatch: [
        '<rootDir>/tests/**/*.test.js'
    ],
    collectCoverageFrom: [
        'app/**/*.{js,jsx}',
        '!app/renderer/dist/**',
        '!app/main/main.js'
    ],
    transform: {
        '^.+\\.(js|jsx)$': 'babel-jest'
    },
    transformIgnorePatterns: [
        'node_modules/(?!(better-sqlite3)/)'
    ]
};
