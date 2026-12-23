
module.exports = {
    default: {
        requireModule: [
            'ts-node/register',
        ],

        require: [
            'src/support/hooks.ts',
            'src/steps/users.step.ts',
        ],

        paths: [
            'features/**/*.feature',
        ],

        format: [
            'pretty',
        ],

        publishQuiet: true,
    },
};
