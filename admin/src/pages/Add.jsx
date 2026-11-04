import React from "react";
import { useState } from "react";
import { IoMdCloudUpload } from "react-icons/io";
import {backendUrl} from '../App'
import axios from 'axios'
import {toast} from 'react-toastify'
const Add = ({token}) => {
    const [image1, setImage1] = useState(false)
    const [image2, setImage2] = useState(false)
    const [image3, setImage3] = useState(false)
    const [image4, setImage4] = useState(false)

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [sizes, setSizes] = useState([]);
    const [category, setCategory] = useState('Women');
    const [subcategory, setSubcategory] = useState('Topwear');
    const [bestseller, setBestseller] = useState(false);
   
    
    const onSubmitHandler = async(e) =>{
        e.preventDefault();
        try{
          const formData  = new FormData()

          formData.append('name', name)
          formData.append('description',description)
          formData.append('price', price)
          formData.append('sizes',JSON.stringify(sizes) )
          formData.append('category', category)
          formData.append('subcategory', subcategory)
          formData.append('bestseller', bestseller)

          image1 && formData.append("image1", image1)
          image2 && formData.append("image2", image2)
          image3 && formData.append("image3", image3)
          image4 && formData.append("image4", image4)

          const response = await axios.post(backendUrl + '/api/product/add',formData,{headers:{token}})
          if(response.data.success){
            toast.success(response.data.message)
            setName('')
            setDescription('')
            setSizes([])
            setPrice('')
            setCategory("Men")
            setSubcategory("Topwear")
            setBestseller(false)

            setImage1(false)
            setImage2(false)
            setImage3(false)
            setImage4(false)
            console.log(response.data)
          }else{
            toast.error(response.data.message)
          }
          
        }catch(error){
           console.log(error.message)
           toast.error(error.message)
        }
    }

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col w-full">
      <div className="flex flex-col w-full  gap-5">
        <p className="text-xl font-bold">Upload Image</p>
        <div className="flex gap-4">
          <div className="w-20 h-20 bg-gray-200 flex items-center justify-center border border-gray-400">
            <label htmlFor="image1">
              {
                !image1 ? <IoMdCloudUpload /> : <img className=" w-20 h-20 object-fill" src={URL.createObjectURL(image1)} />
              }
              <input onChange={(e)=>setImage1(e.target.files[0])} type="file" id="image1" hidden />
            </label>
          </div>

          <div className="w-20 h-20 bg-gray-200 flex items-center justify-center  border border-gray-400">
            <label htmlFor="image2">
             { 
               !image2 ? <IoMdCloudUpload /> : <img className=" w-20 h-20 object-fill" src={URL.createObjectURL(image2)} />
             }
              <input onChange={(e)=>setImage2(e.target.files[0])} type="file" id="image2" hidden />
            </label>
          </div>

          <div className="w-20 h-20 bg-gray-200 flex items-center justify-center  border border-gray-400">
            <label htmlFor="image3">
              {
                !image3 ? <IoMdCloudUpload /> : <img className=" w-20 h-20 object-fill"  src={URL.createObjectURL(image3)} />
              }
              <input onChange={(e)=>setImage3(e.target.files[0])} type="file" id="image3" hidden />
            </label>
          </div>

          <div className="w-20 h-20 bg-gray-200 flex items-center justify-center  border border-gray-400">
            <label htmlFor="image4">
            {
                !image4 ? <IoMdCloudUpload /> : <img className=" w-20 h-20 object-fill" src={URL.createObjectURL(image4)} />
            }
              <input onChange={(e)=>setImage4(e.target.files[0])} type="file" id="image4" hidden />
            </label>
          </div>
        </div>

        <div className="">
          <p className="text-xl font-bold ">Product Name</p>
          <input onChange={(e)=>setName(e.target.value)} value={name}
            className="w-[50%] border border-gray-200 px-3 py-2 rounded focus:outline-1 focus:outline-gray-300"
            type="text"
            placeholder="Type Here"
          />
        </div>
        <div className="">
          <p className="text-xl font-bold ">Product description</p>
          <textarea onChange={(e)=>setDescription(e.target.value)}  value={description}
            className="w-[50%] border border-gray-200 px-3 py-2 rounded focus:outline-1 focus:outline-gray-300"
            type="text"
            placeholder="Type Here"
          ></textarea>
        </div>
        <div className="flex gap-8 flex-col md:flex-row">
          <div className="">
            <p className=" font-bold ">Product category</p>
            <select onChange={(e)=>setCategory(e.target.value)}
              className="border border-gray-200 px-2 py-1 mt-2 rounded focus:outline-gray-300"
              name=""
              id=""
            >
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
          <div className="">
            <p className=" font-bold ">Product sub category</p>
            <select  onChange={(e)=>setSubcategory(e.target.value)}
              className="border border-gray-200 px-2 py-1 mt-2 rounded focus:outline-gray-300"
              name=""
              id=""
            >
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>

          <div>
            <p className=" font-bold">Product Price</p>
            <input onChange={(e)=>setPrice(e.target.value)} value={price}
              className="w-[50%] border border-gray-200 px-3 py-1 mt-2 rounded focus:outline-1 focus:outline-gray-300"
              type="number"
              placeholder="25"
            />
          </div>
        </div>
        <div className="flex  flex-col">
          <p className="font-bold">Product Sizes</p>
          <div  className="flex gap-4 mt-3">
            <div onClick={()=>setSizes(prev => prev.includes("S") ? prev.filter( (item) => item !== "S") : [...prev, "S"])} className="">
              <p className={`${sizes.includes('S') ? 'bg-blue-200 py-2 px-4' : 'bg-gray-200 py-2 px-4' }`}>S</p>
            </div>
            <div onClick={()=>setSizes(prev => prev.includes("M") ? prev.filter( (item) => item !== "M") : [...prev, "M"])} className="">
              <p className={`${sizes.includes('M') ? 'bg-blue-200 py-2 px-4' : 'bg-gray-200 py-2 px-4' }`}>M</p>
            </div>
            <div onClick={()=>setSizes(prev => prev.includes("L") ? prev.filter( (item) => item !== "L") : [...prev, "L"])} className="">
              <p className={`${sizes.includes('L') ? 'bg-blue-200 py-2 px-4' : 'bg-gray-200 py-2 px-4' }`}>L</p>
            </div>
            <div onClick={()=>setSizes(prev => prev.includes("XL") ? prev.filter( (item) => item !== "XL") : [...prev, "XL"])} className="">
              <p className={`${sizes.includes('XL') ? 'bg-blue-200 py-2 px-4' : 'bg-gray-200 py-2 px-4' }`}>XL</p>
            </div>
            <div onClick={()=>setSizes(prev => prev.includes("XXL") ? prev.filter((item) => item !== "XXL") : [...prev, "XXL"])} className="">
              <p className={`${sizes.includes('XXL') ? 'bg-blue-200 py-2 px-4' : 'bg-gray-200 py-2 px-4' }`}>XXL</p>
            </div>
          </div>
        </div>
        <div className="flex gap-1">
            <input onChange={() => setBestseller(prev => !prev)} checked={bestseller} type="checkbox" id="bestseller"/>
            <label htmlFor="bestseller">Add to Bestseller</label>
        </div>
        <button className=" w-28 px-3 py-2 text-white bg-black rounded hover:[opacity-0.7]">ADD</button>
      </div>
    </form>
  );
};

export default Add;
