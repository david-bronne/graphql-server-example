import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

//DB
import db from "./_db.js";

// Schema
import { typeDefs } from "./schema.js";

// Define your resolvers that would fetch the data from a data base or other source
// context for authentication
  const resolvers = {
    // entry points resolvers
    Query: {
      games () {
        return db.games;
      },
      game(parent, args, context) {
        return db.games.find(game => game.id === args.id);
      },
      reviews () {
        return db.reviews;
      },
      review(parent, args, context) {
        return db.reviews.find(review => review.id === args.id);
      },
      authors () {
        return db.authors;
      },
      author(parent, args, context) {
        return db.authors.find(author => author.id === args.id);
      }, 
    },
    // nested resolvers
    Game: {
      reviews(parent) {
        return db.reviews.filter(r => r.game_id === parent.id);
      } 
    },
    Author: {
      reviews(parent) {
        return db.reviews.filter(r => r.author_id === parent.id);
      } 
    },
    Review: {
      author(parent) {
        return db.authors.find(a => a.id === parent.author_id);
      },
      game(parent) {
        return db.games.find(g => g.id === parent.game_id);
      }
    },
    // Mutation resolvers
    Mutation: {
      deleteGame(parent, args, context) {
        // Find the index of the game to be deleted
        const gameIndex = db.games.findIndex(game => game.id === args.id);
        if (gameIndex === -1) {
          throw new Error("Game not found");
        }
        // Remove the game from the database
        db.games.splice(gameIndex, 1);
        // Return the updated list of games
        return db.games;
      },
      addGame(parent, args, context) {
        const newGame = {
          id: Math.floor(Math.random() * 10000).toString(),
          title: args.game.title,
          platform: args.game.platform,
        };
        db.games.push(newGame);
        return newGame;
      },
      updateGame(parent, args, context) {
        const game = db.games.find(game => game.id === args.id);
        if (!game) {
          throw new Error("Game not found");
        }
        if (args.edits.title !== undefined) {
          game.title = args.edits.title;
        }
        if (args.edits.platform !== undefined) {
          game.platform = args.edits.platform;
        }
        return db.games.find(game => game.id === args.id);
      }
    }
  }


// Create an instance of ApolloServer
const server = new ApolloServer({
  typeDefs, 
  resolvers,
});

// Start the server
const startServer = async () => {
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });
  console.log(`🚀 Server ready at: ${url}`);
};

startServer();