(function () {
  const one = document.getElementById("ex3_one");
  const two = document.getElementById("ex3_two");
  const item = document.getElementById("ex3_element");

  
  item.addEventListener("dragstart", e => {
    e.dataTransfer.setData("text/plain", e.target.id);
  });


  two.addEventListener("dragenter", e => e.preventDefault());
  two.addEventListener("dragover", e => e.preventDefault());

  two.addEventListener("drop", e => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    const el = document.getElementById(id);


    if (el.parentNode === one) {
      two.appendChild(el);
    }
  });
})();
