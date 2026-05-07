import React, { useState } from 'react';
import { 
  Page, Card, FormLayout, TextField, Button, 
  Box, Grid, Text, BlockStack, Frame, Divider 
} from '@shopify/polaris';
import { useNavigate } from 'react-router-dom';

export default function Address() {
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [flat, setFlat] = useState('');
  const [area, setArea] = useState('');
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');

  // Logic: Check if compulsory fields are filled
  // Name, Phone (10 digits), Flat, Pincode (6 digits), aur City compulsory hain
  const isFormInvalid = 
    name.trim() === '' || 
    phone.length < 10 || 
    flat.trim() === '' || 
    pincode.length < 6 || 
    city.trim() === '';

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', paddingBottom: '60px' }}>
      <Frame>
        <Page 
          fullWidth
          title="Delivery Address" 
          backAction={{ content: 'Back', onAction: () => navigate('/cart') }}
        >
          <Grid>
            {/* Main Form - Laptop par center dikhne ke liye columns adjust kiye hain */}
            <Grid.Cell columnSpan={{ xs: 12, md: 8, lg: 7 }}>
              <Card padding="1000">
                <BlockStack gap="500">
                  <Text variant="headingLg">Shipping Details</Text>
                  <Text variant="bodySm" tone="subdued">Fill all the details *</Text>
                  <Divider />
                  
                  <FormLayout>
                    <TextField 
                      label="Full Name *" 
                      value={name} 
                      onChange={(val) => setName(val)} 
                      placeholder="Enter your full name" 
                      autoComplete="name"
                    />
                    
                    <TextField 
                      label="Phone Number *" 
                      type="tel" 
                      value={phone} 
                      onChange={(val) => setPhone(val)} 
                      placeholder="10-digit mobile number" 
                      maxLength={10}
                    />

                    <TextField 
                      label="Flat, House no., Building *" 
                      value={flat} 
                      onChange={(val) => setFlat(val)} 
                    />

                    <TextField 
                      label="Area, Street, Sector (Optional)" 
                      value={area} 
                      onChange={(val) => setArea(val)} 
                    />

                    <Grid>
                      <Grid.Cell columnSpan={{xs: 6, md: 6}}>
                        <TextField 
                          label="Pincode *" 
                          value={pincode} 
                          onChange={(val) => setPincode(val)} 
                          placeholder="6 digits" 
                          maxLength={6}
                        />
                      </Grid.Cell>
                      <Grid.Cell columnSpan={{xs: 6, md: 6}}>
                        <TextField 
                          label="Town/City *" 
                          value={city} 
                          onChange={(val) => setCity(val)} 
                        />
                      </Grid.Cell>
                    </Grid>

                    <TextField 
                      label="State *" 
                      value={state} 
                      onChange={(val) => setState(val)} 
                    />

                    <Box paddingBlockStart="400">
                      {/* Button tabhi enable hoga jab isFormInvalid false hoga */}
                      <Button 
                        variant="primary" 
                        size="large" 
                        fullWidth 
                        tone="success"
                        disabled={isFormInvalid}
                        onClick={() => navigate('/payment')}
                      >
                        {isFormInvalid ? "Please Fill All Fields" : "Save & Proceed to Payment"}
                      </Button>
                    </Box>
                  </FormLayout>
                </BlockStack>
              </Card>
            </Grid.Cell>
            
            {/* Summary Box */}
            <Grid.Cell columnSpan={{ xs: 12, md: 4, lg: 5 }}>
              <Card padding="600">
                <BlockStack gap="400">
                  <Text variant="headingMd">Delivery Estimate</Text>
                  <Divider />
                  <Box padding="400" background="bg-surface-secondary" borderRadius="200">
                    <Text fontWeight="bold" tone="success">FREE Delivery</Text>
                    <Text variant="bodySm">Standard delivery (3-5 business days) apply ho rahi hai.</Text>
                  </Box>
                  {isFormInvalid && (
                    <Text tone="critical" variant="bodySm">
                      ⚠️ To go in Payment page fill the required details.
                    </Text>
                  )}
                </BlockStack>
              </Card>
            </Grid.Cell>
          </Grid>
        </Page>
      </Frame>
    </div>
  );
}