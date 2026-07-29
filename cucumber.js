module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['features/step_definitions/**/*.ts', 'src/**/*.ts'],
    paths: ['features/**/*.feature'],
    format: ['progress-bar']
  }
};
