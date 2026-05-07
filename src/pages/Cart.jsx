import React from 'react';
import { 
  Page, Card, Text, Box, Button, Frame, Grid, 
  Divider, BlockStack, InlineStack 
} from '@shopify/polaris';
import { useNavigate } from 'react-router-dom';

export default function Cart({ cart, removeFromCart }) {
  const navigate = useNavigate();
  
  // FIXED: Absolute Price Cleaning (Regex use karke ₹, space aur comma sab hataya)
  const total = cart.reduce((acc, item) => {
    if (!item || !item.price) return acc;
    // Sirf numbers nikalta hai: "₹2,500" -> 2500
    const priceValue = parseInt(String(item.price).replace(/\D/g, '')) || 0;
    return acc + priceValue;
  }, 0);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', paddingBottom: '60px' }}>
      <Frame>
        <Page 
          fullWidth // Laptop screen ki puri width use karne ke liye
          title="Shopping Cart" 
          backAction={{ content: 'Back', onAction: () => navigate('/') }}
        >
          <Grid>
            {/* Left Side: Product Grid (Laptop optimized) */}
            <Grid.Cell columnSpan={{ xs: 12, md: 8, lg: 9 }}>
              {cart.length === 0 ? (
                <Card padding="1000">
                  <Box textAlign="center">
                    <Text variant="headingLg" as="h2">Aapka cart khali hai!</Text>
                    <Box paddingBlockStart="400">
                      <Button onClick={() => navigate('/')} variant="primary">Shop Now</Button>
                    </Box>
                  </Box>
                </Card>
              ) : (
                <Grid>
                  {cart.map((item, index) => (
                    // md: 3 aur lg: 3 matlab laptop par 4 products ek line mein
                    <Grid.Cell key={index} columnSpan={{ xs: 6, sm: 4, md: 3, lg: 3 }}>
                      <Card padding="0">
                        <Box padding="0">
                          <img 
                            src={item.image} 
                            style={{ 
                              width: '100%', 
                              height: '140px', // Chota aur clean size
                              objectFit: 'cover', 
                              borderTopLeftRadius: '8px', 
                              borderTopRightRadius: '8px' 
                            }} 
                            alt={item.name}
                          />
                        </Box>
                        <Box padding="300">
                          <BlockStack gap="200">
                            <Text variant="headingSm" truncate>{item.name}</Text>
                            <Text variant="bodyMd" fontWeight="bold" tone="success">
                              ₹{item.price}
                            </Text>
                            <Button 
                              tone="critical" 
                              variant="tertiary" 
                              fullWidth 
                              size="slim"
                              onClick={() => removeFromCart(index)}
                            >
                              Remove
                            </Button>
                          </BlockStack>
                        </Box>
                      </Card>
                    </Grid.Cell>
                  ))}
                </Grid>
              )}
            </Grid.Cell>

            {/* Right Side: Order Summary (Sticky) */}
            <Grid.Cell columnSpan={{ xs: 12, md: 4, lg: 3 }}>
              <div style={{ position: 'sticky', top: '20px' }}>
                <Card padding="600">
                  <BlockStack gap="400">
                    <Text variant="headingLg">Order Summary</Text>
                    <Divider />
                    
                    <InlineStack align="space-between">
                      <Text variant="bodyLg">Total Items:</Text>
                      <Text variant="bodyLg" fontWeight="bold">{cart.length}</Text>
                    </InlineStack>

                    <InlineStack align="space-between">
                      <Text variant="headingMd">Grand Total:</Text>
                      <Text variant="headingMd" tone="success">
                        ₹{total.toLocaleString('en-IN')}
                      </Text>
                    </InlineStack>

                    <Box paddingBlockStart="200">
                      <Button 
                        variant="primary" 
                        fullWidth 
                        size="large"
                        tone="success" 
                        disabled={cart.length === 0} 
                        onClick={() => navigate('/address')}
                      >
                        Checkout Now
                      </Button>
                    </Box>
                  </BlockStack>
                </Card>
              </div>
            </Grid.Cell>
          </Grid>
        </Page>
      </Frame>
    </div>
  );
}