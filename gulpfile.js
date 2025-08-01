const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));

function styles (){
    return gulp.src('./src/styles/*.scss') //recupera os arq
        .pipe(sass({outputStyle: 'compressed'})) //encadeando compilacao sass
        .pipe(gulp.dest('./dist/css')); //enviando comprimido para uma pasta
}

/*
function testeGulp(cb){
    console.log("ooa mundo");
    cb()
}
*/
exports.default = styles;
exports.watch = function() {
    gulp.watch('./src/styles/*.scss', gulp.parallel(styles))
}