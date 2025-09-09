import { SimpleHttpClient } from './clases/SimpleHttpClient';
import { FetchAdapter } from './clases/FetchAdapter';
import { AxiosAdapter } from './clases/AxiosAdapter';

export async function runAdapter() {
  console.log('\n=== ADAPTER: Fetch ↔ Axios ===');
  const url = 'https://jsonplaceholder.typicode.com/todos/1';

  const client = new SimpleHttpClient(new FetchAdapter());
  const fetchResult = await client.get<any>(url);
  console.log('Con fetch:', fetchResult);

  client.setAdapter(new AxiosAdapter());
  const axiosResult = await client.get<any>(url);
  console.log('Con axios:', axiosResult);
}