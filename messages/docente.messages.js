module.exports = {
    success: {
        s0: {
            code: "DocenteCreated",
            http: 201,
            type: "success"
        },
        s1: {
            http: 200,
            code: "DocenteUpdated",
            type: "success"
        },
        s2: {
            http: 200,
            code: "DocenteFound",
            type: "success"
        },
        s3: {
            http: 200,
            code: "DocenteDeleted",
            type: "success"
        },
        s4: {
            http: 200,
            code: "Deactivated",
            type: "success"
        },
        s5: {
            http: 204,
            code: "NoDocentes",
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
            code: "DocenteNotFound",
            type: "error"
        }
    }
}