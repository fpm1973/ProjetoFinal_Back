module.exports = {
    success: {
        s0: {
            code: "AlunoCreated",
            http: 201,
            type: "success"
        },
        s1: {
            http: 200,
            code: "AlunoUpdated",
            type: "success"
        },
        s2: {
            http: 200,
            code: "AlunoFound",
            type: "success"
        },
        s3: {
            http: 200,
            code: "AlunoDeleted",
            type: "success"
        },
        s4: {
            http: 200,
            code: "Deactivated",
            type: "success"
        },
        s5: {
            http: 204,
            code: "NoAlunos",
            type: "success"
        },
        s6: {
            http: 200,
            code: "Activated",
            type: "success"
        }
    },
    error: {
        e0: {
            http: 404,
            code: "AlunoNotFound",
            type: "error"
        }
    }
}