import React from "react"; //import thư viện React
import ReactDOM from "react-dom/client"; //import thư viện ReactDOM

//Tạo một component App
function App() {
    return (
        <div>
            <h1>Hello World!</h1>
        </div>
    );
}

//Kết xuất component App vào phần tử có id là root trong index.html
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>)