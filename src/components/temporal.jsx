import { pages } from "../data/page-label.js";

function DebugComponent() {
  console.log("Pages array:", pages);
  console.log("Pages length:", pages.length);
  
  // Verificar cada elemento
  pages.forEach((page, index) => {
    console.log(`Page ${index}:`, page);
    console.log(`Label type:`, typeof page.label);
    console.log(`Path type:`, typeof page.path);
    console.log(`ID type:`, typeof page.id);
  });

  return (
    <div>
      <h2>Debug Pages</h2>
      <pre>{JSON.stringify(pages, null, 2)}</pre>
      
      <h3>Manual render test:</h3>
      {pages.map((page, index) => (
        <div key={page.id || index}>
          <p>Label: {String(page.label)}</p>
          <p>Path: {String(page.path)}</p>
          <p>ID: {String(page.id)}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default DebugComponent;