(function () {
  const one = document.getElementById("ex3_one");
  const two = document.getElementById("ex3_two");
  const items = document.querySelectorAll("#ex3_one > div, #ex3_two > div"); 


  function enableDrop(container) {
    container.addEventListener("dragenter", e => e.preventDefault());
    container.addEventListener("dragover", e => e.preventDefault());

    container.addEventListener("drop", e => {
      e.preventDefault();
      const id = e.dataTransfer.getData("text/plain");
      const el = document.getElementById(id);

     
      const children = Array.from(container.children).filter(c => c !== el);

  
      const afterElement = children.find(child => {
        const rect = child.getBoundingClientRect();
        return e.clientY < rect.top + rect.height / 2;
      });

      if (afterElement) {
        container.insertBefore(el, afterElement);
      } else {
        container.appendChild(el);
      }
    });
  }

  
  items.forEach(item => {
    item.setAttribute("draggable", true);
    item.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", e.target.id);
    });
  });

  
  enableDrop(one);
  enableDrop(two);
})();
