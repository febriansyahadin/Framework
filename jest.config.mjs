import nextJest from 'next/jest.js';

const createJestConfig = nextJest({
  dir: './',
});

const config = {
  // ✅ environment React
  testEnvironment: 'jsdom',

  // ✅ setup jest-dom (toBeInTheDocument dll)
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],

  // ✅ supaya bisa import tanpa ../../
  modulePaths: ['<rootDir>/src'],

  // ✅ aktifkan coverage
  collectCoverage: true,

  // ✅ FOKUS coverage hanya ke file yang kamu test
  collectCoverageFrom: [
    'src/views/produk/**/*.{ts,tsx}',
    'src/components/layouts/**/*.{ts,tsx}',

    // ❌ exclude yang tidak perlu
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!**/.next/**',
    '!**/coverage/**',
    '!**/pages/api/**',
  ],
};

export default createJestConfig(config);