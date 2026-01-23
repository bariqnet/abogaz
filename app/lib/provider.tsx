'use client';

import {
 ApolloClient,
 ApolloLink,
 ApolloProvider,
 HttpLink,
 InMemoryCache,
} from '@apollo/client';
import { Amplify } from "aws-amplify";
import config from "../aws-exports";

Amplify.configure(config, { ssr: true });



const authLink = new ApolloLink((operation, forward) => {
    const token = 'da2-jd5lsnfainailix4jcv7jkuusa';
    if(token){
        operation.setContext({
            headers: {
                'x-api-key': token
            }
        })
    }

    return forward(operation);
});



const httpLink = new HttpLink({
    uri: 'https://jmc6laro7fdkjlwnx43cbutycy.appsync-api.us-east-1.amazonaws.com/graphql',
});



const client = new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
});

interface IGraphQlProviderProps {
 children: React.ReactNode;
}

const GraphQlProvider: React.FC<IGraphQlProviderProps> = ({
 children,
}) => {
 return (
  <ApolloProvider client={client}>
   {children}
  </ApolloProvider>
 );
};

export default GraphQlProvider;
