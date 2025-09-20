# Fetch

## Learning Goals

- [ ] Fetch data in a React application
- [ ] Update state based on API responses

## Review: What is the Request-Response Cycle?

**Frontend - Presentational**  
**Backend - Database**

## Fetch

`fetch` is a built-in function that lets you request data from a backend server.
In the previous lesson, you built a backend that serves data.
In this lesson, you’ll use that server to send data to the front end.

## How does Fetch work?

The `fetch` function is used to make **HTTP requests**. When provided with a URL (and optionally a request object), it sends a request to that address. The backend then processes the request based on the **HTTP verb** (such as GET, POST, PUT, or DELETE) and the specified endpoint.

## Fetch and Asynchronous JavaScript

An asynchronous function is a function that runs outside the normal, step-by-step flow of code execution. While it works in the background, the rest of the app keeps running. When the function finishes, its result is added back into the flow.

Think of it like this: you’re waiting in line at the checkout when you realize you left your wallet in the car. You quickly step out of line to grab your wallet while the line keeps moving. When you return, you join the line again right where you need to be.

JavaScript includes many asynchronous functions, such as `setTimeout`, `setInterval`, `readFile()`, and `writeFile()`.  
In this lesson, though, we’ll focus on a few that are specifically used to make **HTTP requests**.

The `fetch` function is one of those asynchronous tools.  
It works together with the `async` and `await` keywords to handle asynchronous operations more cleanly.

- A `fetch` request **returns a Promise**, meaning it creates a place holder object while it waits for data to be retrieved.
- While waiting for a response, the rest of our program can continue executing.
- Once the response is received, the part of the program handling the data is **reintroduced into the execution flow**.
- The **response object** contains our data and other helpful information about the response, such as the status code.
- However, we can’t access the body of the response (our actual data) directly it must be **parsed** first.
- Think of the response object like an **envelope**: it tells you where the letter came from and who it’s for, but you can’t read the contents until you open the envelope.
- - The `.json()` method is another **asynchronous** function that retrieves data from the response body.
- It must be called with the `await` keyword, just like `fetch`.
- Once parsing is complete, you’ll have access to the actual data.

```
async function getData() {

        const response = await fetch('https://example.com/resource');
        const data = await response.json();
        console.log(data);

}

getData();
```

### Setup

1. Navigate into your project folder
2. Install dependencies: npm install
3. Start the dev server: npm run dev
4. Open http://localhost:5173/

### Deliverables

1. Run server

- Open a second terminal.
- In that terminal, run `cd api` to move into the **api** folder.
- Enter `npm run server` to start the server.
- Visit [http://localhost:3000/restaurants](http://localhost:3000/restaurants) in your browser to confirm it’s running.

2. Creat a fetch request

- Add a button to **App.jsx** that says **"Fetch Restaurants"**.
- Create an **asynchronous function** named **getRestaurants** that makes a **GET** `fetch` request to `http://localhost:3000/restaurants`.
- Add an **onClick** to the button that triggers **getRestaurants** and confirm you’re getting a response back with a `console.log`.
- Take a moment to observe the object in the console.
- Do a bit of research to learn what some of the keys mean and how they’re used. Leave a comment in App on your findings. Research at least 2 keys.
- Remove the `await` keyword and run the fetch again. Observe what happens. Leave a comment with your observations in App.
- Make a mental note of the result in case you encounter this issue again.
- Finally, add the `await` back so the code works as before.

<details>
  <summary>Click Here to view solution</summary>
  ```
        function App() {
          const [restaurantState, setRestaurants] = useState([]);
          const getRestaurants = async () => {
            const res = await fetch("http://localhost:3000/restaurants");
            console.log(res)
          };
          return (
            <div className="App">
              <RestaurantsContainer restaurants={restaurantState} />
              <button onClick={getRestaurants}>Fetch Restraunts</button>
            </div>
          );
        }

        export default App;
    ```

</details>

3. Parce the data with .json()

- `.json()` is also an **asynchronous** method that returns a **Promise**.
- Use the `await` keyword and call `.json()` on the response, saving the result to a variable named **data**.
- `console.log` the **data** variable to verify it has been converted into an array of restaurants.

<details>
  <summary>Click Here to view solution</summary>
  ```
        function App() {
          const [restaurantState, setRestaurants] = useState([]);
          const getRestaurants = async () => {
            const res = await fetch("http://localhost:3000/restaurants");
            const data = await res.json();
            console.log(data);
          };
         
    ```

</details>

4. Update State

- At the end of **getRestaurants**, call **setRestaurants** and pass it the data returned from the fetch request.
- Click the button to confirm the data is fetched and renders correctly.

<details>
<summary>Click Here to view solution</summary>

    ```
        function App() {
        const [restaurantState, setRestaurants] = useState([]);
        const getRestaurants = async () => {
          const res = await fetch("http://localhost:3000/restaurants");
          const data = await res.json();
          setRestaurants(data);
        };
        return (
          <div className="App">
            <RestaurantsContainer restaurants={restaurantState} />
            <button onClick={getRestaurants}>Fetch Restraunts</button>
          </div>
        );
      }

      export default App;

    ```

</details>

## Submission Instructions

1. Push your code to GitHub.
2. Submit the link to your GitHub repository URL.
