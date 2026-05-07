import React, { useState } from 'react';
import { 
  Page, Card, Box, Text, TextField, Button, 
  FormLayout, InlineStack, Divider, Frame, Grid, 
  ChoiceList, BlockStack, Badge 
} from '@shopify/polaris';
import { useNavigate } from 'react-router-dom';

export default function Payment({ cart }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState(['card']); // Default Selection

  // Price Calculation Logic (Regex used to clean string like "₹4,999")
  const total = cart.reduce((acc, item) => {
    if (!item || !item.price) return acc;
    const priceValue = parseInt(String(item.price).replace(/\D/g, '')) || 0;
    return acc + priceValue;
  }, 0);

  const handlePlaceOrder = () => {
    setLoading(true);
    // Fake Processing Delay
    setTimeout(() => {
      setLoading(false);
      alert(`🎉 Congrats! Your order via ${method[0].toUpperCase()} has been placed successfully.`);
      window.location.href = "/"; // Order ke baad Dashboard par redirect
    }, 2000);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', paddingBottom: '60px' }}>
      <Frame>
        <Page 
          fullWidth
          title="Payment & Order Placement" 
          backAction={{ content: 'Back', onAction: () => navigate('/address') }}
        >
          <Grid>
            {/* Left Side: Payment Methods */}
            <Grid.Cell columnSpan={{ xs: 12, md: 8, lg: 8 }}>
              <Card padding="800">
                <BlockStack gap="500">
                  <Text variant="headingLg" as="h2">Select Payment Method</Text>
                  <Divider />
                  
                  <ChoiceList
                    title="Available Options"
                    choices={[
                      {label: 'Credit / Debit Card', value: 'card'},
                      {label: 'UPI (Google Pay, PhonePe, Paytm)', value: 'upi'},
                      {label: 'Cash on Delivery (COD)', value: 'cod'}
                    ]}
                    selected={method}
                    onChange={(val) => setMethod(val)}
                  />

                  <Box padding="400" background="bg-surface-secondary" borderRadius="200">
                    {method[0] === 'card' && (
                      <FormLayout>
                        <Text variant="bodyMd" fontWeight="bold">Card Details</Text>
                        <TextField label="Card Holder Name" placeholder="Raj Kol" />
                        <TextField label="Card Number" placeholder="0000 0000 0000 0000" />
                        <InlineStack gap="400">
                          <div style={{flex: 1}}><TextField label="Expiry" placeholder="MM/YY" /></div>
                          <div style={{flex: 1}}><TextField label="CVV" type="password" placeholder="***" /></div>
                        </InlineStack>
                      </FormLayout>
                    )}

                    {method[0] === 'upi' && (
                      <FormLayout>
                        <Text variant="bodyMd" fontWeight="bold">UPI Transfer</Text>
                        <TextField label="UPI ID" placeholder="username@okaxis" helpText="Example: 9876543210@ybl" />
                      </FormLayout>
                    )}

                    {method[0] === 'cod' && (
                      <BlockStack gap="200">
                        <Text variant="bodyMd" fontWeight="bold">Cash on Delivery</Text>
                        <Text tone="subdued">Pay  ₹{total.toLocaleString('en-IN')} at the time of delivery.</Text>
                        <Badge tone="attention"> Please keep exact change ready.</Badge>
                      </BlockStack>
                    )}
                  </Box>

                  {/* PLACE ORDER BUTTON */}
                  <Box paddingBlockStart="400">
                    <Button 
                      variant="primary" 
                      fullWidth 
                      size="large" 
                      tone="success"
                      loading={loading}
                      onClick={handlePlaceOrder}
                    >
                      Place Order (₹{total.toLocaleString('en-IN')})
                    </Button>
                  </Box>
                </BlockStack>
              </Card>
            </Grid.Cell>

            {/* Right Side: Final Bill Summary */}
            <Grid.Cell columnSpan={{ xs: 12, md: 4, lg: 4 }}>
              <div style={{ position: 'sticky', top: '20px' }}>
                <Card padding="600">
                  <BlockStack gap="400">
                    <Text variant="headingMd">Order Summary</Text>
                    <Divider />
                    <InlineStack align="space-between">
                      <Text>Items ({cart.length}):</Text>
                      <Text>₹{total.toLocaleString('en-IN')}</Text>
                    </InlineStack>
                    <InlineStack align="space-between">
                      <Text>Delivery Charges:</Text>
                      <Text tone="success">FREE</Text>
                    </InlineStack>
                    <Divider />
                    <InlineStack align="space-between">
                      <Text variant="headingLg">Grand Total:</Text>
                      <Text variant="headingLg" tone="success">₹{total.toLocaleString('en-IN')}</Text>
                    </InlineStack>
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