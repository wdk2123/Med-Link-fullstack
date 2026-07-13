export const userTypeDefs = `#graphql
    type User {
        _id: ID!
        username: String!
        role: String!
        createdAt: String
    }

    type AuthPayload {
        success: Boolean!
        message: String!
        token: String
        user: User
    }

    extend type Mutation {
        register(username: String!, password: String!, role: String): AuthPayload!
        login(username: String!, password: String!): AuthPayload!
    }
`;