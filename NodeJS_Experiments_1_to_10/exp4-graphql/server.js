const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
  }
  type Query {
    hello: String
    students: [Student]
  }
`);

const students = [
  { id: '1', name: 'Asha', age: 21 },
  { id: '2', name: 'Ravi', age: 22 }
];

const root = {
  hello: () => 'Hello from GraphQL!',
  students: () => students
};

const app = express();
app.use('/graphql', graphqlHTTP({
  schema,
  rootValue: root,
  graphiql: true
}));

app.listen(4000, () => {
  console.log('GraphQL API running at http://localhost:4000/graphql');
});
