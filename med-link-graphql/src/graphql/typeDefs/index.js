import { userTypeDefs } from './user.typeDefs.js'; 
const baseTypeDefs = `#graphql
    type Query {
        _empty: String
    }
    type Mutation {
        _empty: String
    }
`;


export default [baseTypeDefs, userTypeDefs];