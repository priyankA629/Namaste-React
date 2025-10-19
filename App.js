const parent = React.createElement("div", {id: "parent"}, [
    React.createElement("div",{id: "child1"},[
    React.createElement("h1", {id: "heading_1"}, "Heading 1"),
      React.createElement("h1", {id: "heading_2"}, "Heading 2"),
    ]),
    React.createElement("div",{id: "parent"},)[
    React.createElement("div",{id: "child1"},[
    React.createElement("h1", {id: "heading_1"}, "Heading 1"),
      React.createElement("h1", {id: "heading_2"}, "Heading 2"),
    ]),

]);

const root = ReactDom.createElement(document.getElementById("root"));

root.render(parent);