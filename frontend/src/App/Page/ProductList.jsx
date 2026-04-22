import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton
} from '@mui/material';
import axios from 'axios';
import DeleteIcon from '@mui/icons-material/Delete';

const ProductList = () => {

  const [products, setProducts] = useState([]); /** state to hold products */

  useEffect(() => {
    fetchProducts();
  }, []);

  //implement the get products function
  const fetchProducts = async () => {
    try{
      const response = await axios.get('http://localhost:5000/api/products');
      setProducts(response.data);
    } catch(error){
      console.log("Error fetching products: ", error);
    }
  };

  //implement the delete function
  const handleDelete = async (id) => {
    try{
      await axios.delete(`http://localhost:5000/api/products/${id}`); // talk to backend

      setProducts(products.filter(product => product.id !== id));
    } catch(error){
      console.error("Error deleteing product: ", error);
    }
  };

  return ( // container centered on screen
    <Container sx = {{ py: 4, display: 'flex', justifyContent: 'center' }}>
      <Grid container spacing = {4} justifyContent = 'center' maxWidth = 'lg'>

        {products.map((product) => (
          <Grid item key = {product.id} xs = {12} sm = {6} md = {4}>
            <Card sx = {{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column'}}>
              {/** Delete Button (top left) */}
              <IconButton aria-label = "delete" onClick = {() => handleDelete(product.id)}
                sx = {{position: 'absolute', top: 5, left: 5, color: 'red'}}>
                <DeleteIcon/>
              </IconButton>

              {/** Prod image */}
              <CardMedia component = "img" height = "200" image = {product.imageUrl} alt = {product.name}/>

              {/** prod details */}
              <CardContent sx = {{ flexGrow: 1}}>
                <Typography gutterBottom variant = "h6" component = "h2" fontWeight = "bold">
                  {product.name}
                </Typography>
                <Typography variant = "body1" color = "text.primary" sx = {{ mb: 1}}>
                  ${product.price}
                </Typography>
                <Typography variant = "body2" color = "text.secondary">
                  {product.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}

      </Grid>

    </Container>
  );
};

export default ProductList;