const categories=[
{
name:"Chocolate",
img:"/chocolate.jpg"
},
{
name:"Vanilla",
img:"/vanilla.jpg"
},
{
name:"Mango",
img:"/mango.jpg"
}
]


function Categories(){

return(
<div className="categories">

{
categories.map((item)=>(
<div className="card">

<img src={item.img}/>

<h3>{item.name}</h3>

</div>
))
}

</div>
)

}

export default Categories;