module.exports = (app) => {

    app.use('/', require("../routes/home.routes"));
    app.use('/docentes', require('../routes/docente.routes'));
    app.use('/docenteslista', require('../routes/docentelista.routes'));
    app.use('/propostas', require('../routes/proposta.routes'));
    app.use('/alunos', require('../routes/aluno.routes'));
    app.use('/auth', require('../routes/auth.routes'));
}