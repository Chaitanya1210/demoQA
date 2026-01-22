const environments = {
  production: {
    baseURL: 'https://demoqa.com',
    username: 'chaitanyapavan',
    password: 'Testing@123',
  },
};

const envName = process.env.TEST_ENV || 'production';

if (!environments[envName]) {
  throw new Error(
    `Invalid Test Environment "${envName}". Available environments are ${Object.keys(environments).join(', ')}`
  );
}

module.exports = {
  envName,
  ...environments[envName],
};
