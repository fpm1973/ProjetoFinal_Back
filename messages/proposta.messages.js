module.exports = {
    success: {
        s0: {
            code: "PropostaCreated",
            http: 201,
            type: "success"
        },
        s1: {
            http: 200,
            code: "PropostaUpdated",
            type: "success"
        },
        s2: {
            http: 200,
            code: "PropostaFound",
            type: "success"
        },
        s3: {
            http: 200,
            code: "PropostaDeleted",
            type: "success"
        },
        s4: {
            http: 200,
            code: "Deactivated",
            type: "success"
        },
        s5: {
            http: 204,
            code: "NoPropostas",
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
            code: "PropostaNotFound",
            type: "error"
        }
    }
}