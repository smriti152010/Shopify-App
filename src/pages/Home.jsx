import React, { useState } from 'react';
import {
  Page, Card, Text, Thumbnail, Box, InlineStack, Frame, TopBar, 
  Button, Modal, Grid, Divider, Badge
} from '@shopify/polaris';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const allProducts = [
  { id: 1, name: "Wireless Headphones", price: "₹2,500", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", category: "Electronics" },
  { id: 2, name: "Smart Watch", price: "₹4,999", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", category: "Electronics" },
  { id: 3, name: "Leather Wallet", price: "₹1,200", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400", category: "Accessories" },
  { id: 4, name: "Canvas Backpack", price: "₹1,800", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", category: "Accessories" },
  { id: 5, name: "Bluetooth Speaker", price: "₹3,500", image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=400", category: "Electronics" },
  { id: 6, name: "Gaming Mouse", price: "₹999", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400", category: "Electronics" },
  { id: 7, name: "Keyboard RGB", price: "₹2,200", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400", category: "Electronics" },
  { id: 8, name: "Digital Camera", price: "₹45,600", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400", category: "Electronics" },
  { id: 9, name: "Running Shoes", price: "₹5,400", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", category: "Footwear" },
  { id: 10, name: "Laptop Sleeve", price: "₹850", image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400", category: "Accessories" },
  { id: 11, name: "Desk Lamp", price: "₹1,450", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400", category: "Home Decor" },
  { id: 12, name: "Gaming Speaker", price: "₹1,999", image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400", category: "Electronics" },
  { id: 13, name: "Yoga Mat", price: "₹1,100", image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=400", category: "Fitness" },
  { id: 14, name: "Dumbbell Set", price: "₹2,999", image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400", category: "Fitness" },
  { id: 15, name: "Table Plant", price: "₹450", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400", category: "Home Decor" },
  { id: 16, name: "Polarized Sunglasses", price: "₹2,100", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400", category: "Accessories" }
];

export default function Home({ cart, addToCart }) {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleLogout = () => signOut(auth).then(() => navigate('/login'));

  // Logic for related products
  const related = selectedProduct 
    ? allProducts.filter(p => p.category === selectedProduct.category && p.id !== selectedProduct.id).slice(0, 4)
    : [];

  const topBarMarkup = (
    <TopBar
      userMenu={
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button 
            className="lavender-btn" 
            onClick={() => navigate('/cart')}
          >
            🛒 Cart ({cart.length})
          </button>
          <button 
            onClick={handleLogout} 
            style={{ 
              background: '#fee2e2', 
              color: '#991b1b', 
              border: '1px solid #fecaca', 
              padding: '8px 15px', 
              borderRadius: '8px', 
              cursor: 'pointer' 
            }}
          >
            Logout
          </button>
        </div>
      }
    />
  );

  return (
    <Frame topBar={topBarMarkup}>
      <Page 
        title="Shopify Dashboard" 
        primaryAction={<Button variant="primary" tone="success">+ Add Product</Button>}
      >
        <Grid>
          {allProducts.map((product) => (
            <Grid.Cell key={product.id} columnSpan={{ xs: 6, sm: 4, md: 3, lg: 3 }}>
              <div 
                onClick={() => { setSelectedProduct(product); setIsPreviewOpen(true); }} 
                style={{ cursor: 'pointer' }}
              >
                <Card padding="400">
                  <Box align="center">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px' }} 
                    />
                  </Box>
                  <Box paddingBlockStart="300">
                    <Text variant="headingMd" as="h3" alignment="center" truncate>{product.name}</Text>
                    <Text variant="bodyLg" fontWeight="bold" tone="success" alignment="center">{product.price}</Text>
                    <Box paddingBlockStart="200">
                      <button 
                        className="lavender-btn" 
                        style={{ width: '100%' }} 
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          addToCart(product); 
                        }}
                      >
                        Add to Cart
                      </button>
                    </Box>
                  </Box>
                </Card>
              </div>
            </Grid.Cell>
          ))}
        </Grid>

        {/* Product Preview Modal */}
        <Modal 
          open={isPreviewOpen} 
          onClose={() => setIsPreviewOpen(false)} 
          title="Product Details"
        >
          <Modal.Section>
            {selectedProduct && (
              <Box>
                <InlineStack gap="500" blockAlign="center">
                  <img 
                    src={selectedProduct.image} 
                    alt="Preview" 
                    style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '12px' }} 
                  />
                  <Box>
                    <Text variant="headingLg" as="h2">{selectedProduct.name}</Text>
                    <Text variant="headingXl" tone="success">{selectedProduct.price}</Text>
                    <Badge tone="info">{selectedProduct.category}</Badge>
                  </Box>
                </InlineStack>

                <Box paddingBlockStart="500" paddingBlockEnd="200">
                  <Divider />
                  <Box paddingBlockStart="300">
                    <Text variant="headingMd" as="h3">More Related Products</Text>
                  </Box>
                </Box>

                <InlineStack gap="400">
                  {related.map(rp => (
                    <Box key={rp.id} width="80px" textAlign="center">
                      <Thumbnail source={rp.image} size="medium" alt={rp.name} />
                      <Text variant="bodyXs" truncate>{rp.name}</Text>
                    </Box>
                  ))}
                </InlineStack>

                <Box paddingBlockStart="600">
                  <Button 
                    variant="primary" 
                    fullWidth 
                    onClick={() => { 
                      addToCart(selectedProduct); 
                      setIsPreviewOpen(false); 
                    }}
                  >
                    Add to Cart
                  </Button>
                </Box>
              </Box>
            )}
          </Modal.Section>
        </Modal>
      </Page>
    </Frame>
  );
}