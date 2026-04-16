d3.select("h1")
  .style("color", "green");

d3.select(".container")
  .append("p")
  .text("Purchasing a low energy consumption TV will help with your energy bills!");

d3.select("svg")
  .append("rect")
    .attr("x", 50)
    .attr("y", 350)
    .attr("width", 120)
    .attr("height", 30)
    .style("fill", "yellow");
