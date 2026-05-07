import React from 'react';
import { Page, Card, FormLayout, TextField, Button, Text, Box } from '@shopify/polaris';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', backgroundColor: '#e0f2fe' }}>
      <Page narrowWidth>
        <Card>
          <Box padding="800">
            <Box textAlign="center" paddingBlockEnd="400">
              <Text variant="headingXl" as="h1">Shopify Login</Text>
            </Box>
            <FormLayout>
              <TextField label="Email" autoComplete="email" />
              <TextField label="Password" type="password" />
              <Button variant="primary" fullWidth size="large" onClick={() => navigate('/')}>Login</Button>
              <Box textAlign="center">
                <Text as="p">New here? <Link to="/signup" style={{ color: '#008060' }}>Create Account</Link></Text>
              </Box>
            </FormLayout>
          </Box>
        </Card>
      </Page>
    </div>
  );
}