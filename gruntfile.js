module.exports = function (grunt) {
grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),

    clean: { build: ['dist/styles/*', 'dist/scripts/*'] },

    less: {
    options: {
        compress: false,
        sourceMap: true,
        sourceMapFilename: 'dist/styles/main.css.map',
        sourceMapURL: 'main.css.map'
    },
    build: {
        files: { 'dist/styles/main.css': 'src/styles/main.less' }
    }
    },

    uglify: {
    options: {
        mangle: true,
        compress: true,
        banner: '/*! <%= pkg.name %> - <%= grunt.template.today("yyyy-mm-dd HH:MM") %> */\n'
    },
    build: {
        files: { 'dist/scripts/app.min.js': ['src/scripts/app.js'] }
    }
    },

    watch: {
    styles: { files: ['src/styles/**/*.less'], tasks: ['less'] },
    scripts: { files: ['src/scripts/**/*.js'], tasks: ['uglify'] }
    }
});

grunt.loadNpmTasks('grunt-contrib-clean');
grunt.loadNpmTasks('grunt-contrib-less');
grunt.loadNpmTasks('grunt-contrib-uglify');
grunt.loadNpmTasks('grunt-contrib-watch');

grunt.registerTask('build', ['clean', 'less', 'uglify']);
grunt.registerTask('default', ['build', 'watch']);
};
