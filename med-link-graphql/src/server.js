import dotenv from 'dotenv';
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone'; // <-- Using Standalone instead of Express!

// Database & GraphQL Imports
import connectDB from './config/db.js';
import typeDefs from './graphql/typeDefs/index.js';
import resolvers from './graphql/resolvers/index.js';

dotenv.config();

const startServer = async () => {
    // 1. Connect to MongoDB
    await connectDB();

    // 2. Initialize Apollo Server
    const server = new ApolloServer({
        typeDefs,
        resolvers,
    });

    // 3. Start the Standalone Server
    const PORT = process.env.PORT || 5000;
    const { url } = await startStandaloneServer(server, {
        listen: { port: PORT },
    });

    console.log(` GraphQL Sandbox ready at ${url}`);
};

startServer();