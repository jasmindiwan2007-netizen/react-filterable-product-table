import { useState } from "react";
import './App.css';
function ProductCategoryRow({category})
{
  return(
    <tr>
      <th colSpan={"3"}>
        {category}
      </th>
    </tr>
  );
}
function ProductRow({product})
{
  const name=product.stocked ? product.name : <span style={{color:'red'}}>{product.name}</span>
  return(
    <tr>
      <td>{name}</td>
      <td>{product.price}</td>
      </tr>
  );
}
function ProductTable({products,filterText,inStockOnly})
{
  const rows=[];
  let lastCategory=null;

  products.forEach((product)=>{
    if (product.name.toLowerCase().indexOf(filterText.toLowerCase()) === -1)
    {
      return;
    }
    if (inStockOnly && !product.stocked){
      return;
    }
    if(product.category !== lastCategory){
      rows.push(
        <ProductCategoryRow category={product.category} key={product.category} />
      );
    }
    rows.push(
      <ProductRow product={product} key={product.name} />
    );
    lastCategory=product.category;
  });
  return(
    <table className="grocery-table" style={{border:"1"}} >
      <thead>
        <tr>
          <th style={{color:'blue',padding:'5px'}}>Name </th>
          <th style={{color:'blue',padding:'5px'}}>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
  
}
function SearchBar({filterText,inStockOnly,onFilterTextChange,onInStockOnlyChange})
{
  return(
    <form className="search-container">
      <input type="text" value={filterText} className="search-input"vplaceholder="Search....." onChange={(e)=>{onFilterTextChange(e.target.value)}}/>
      <label>
        
        <input type="checkbox" checked={inStockOnly} className="stock-checkbox" onChange={(e)=>onInStockOnlyChange(e.target.checked)}/>
        {' '} 
        only Show Products in Stock
        </label>
    </form>
  );
}
function FilterableTable()
{
  const [filterText,setFilterText]=useState('');
  const [inStockOnly,setInStockOnly]=useState(false);

  return(
    <div >
      <SearchBar filterText={filterText} inStockOnly={inStockOnly} onFilterTextChange={setFilterText} onInStockOnlyChange={setInStockOnly}/>
      <ProductTable products={PRODUCTS} filterText={filterText} inStockOnly={inStockOnly} />
    </div>
  );
}
const PRODUCTS=[
  {category:"Fruits",price:"$2",stocked:true,name:"WaterMelon"},
    {category:"Fruits",price:"$5",stocked:true,name:"PineApple"},
      {category:"Fruits",price:"$3",stocked:false,name:"Apple"},
        {category:"Vegetables",price:"$2",stocked:true,name:"Cabbage"},
          {category:"Vegetables",price:"$4",stocked:true,name:"Spinach"},
            {category:"Vegetables",price:"$5",stocked:false,name:"Pumpkin"}
];
export default function App()
{
  return <div className="app-wrapper">
    <FilterableTable products={PRODUCTS} />
  </div>;
}