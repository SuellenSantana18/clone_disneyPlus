const gulp = require('gulp');

const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');


function styles (){
    return gulp.src('./src/styles/*.scss') //recupera os arq
        .pipe(sass({outputStyle: 'compressed'})) //encadeando compilacao sass
        .pipe(gulp.dest('./dist/css')); //enviando comprimido para uma pasta
}

function images() {
    console.log("🔍 Procurando imagens em src/images...");
    return gulp.src('./src/images/**/*.{png,jpg,jpeg,gif,svg}', { allowEmpty: true })
        .pipe(imagemin().on('error', (err) => {
            console.error("Erro no imagemin:", err.message);
        }))
        .pipe(gulp.dest('./dist/images'))
        .on('end', () => {
            console.log("✅ Imagens copiadas com sucesso!");
        });
}



exports.default = gulp.parallel(styles, images);

exports.watch = function() {
    gulp.watch('./src/styles/*.scss', gulp.parallel(styles))
}