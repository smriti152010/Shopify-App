import React, { useState } from 'react';
import { Page, Card, FormLayout, TextField, Button, Text, Box } from '@shopify/polaris';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (password.length < 6) {
      alert("Password kam se kam 6 characters ka hona chahiye.");
      return;
    }
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account successfully ban gaya hai!");
      navigate('/');
    } catch (error) {
      alert("Signup Error: " + error.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      backgroundColor: '#e0f2fe' // Light Blue Background
    }}>
      <Page narrowWidth>
        <Card>
          <Box padding="800">
            <Box paddingBlockEnd="600" textAlign="center">
              <Text variant="headingXl" as="h1">Create Shopify Account</Text>
              <Text variant="bodyMd" tone="subdued">Apna store manage karne ke liye sign up karein.</Text>
            </Box>

            <FormLayout>
              <TextField
                label="Email Address"
                type="email"
                value={email}
                onChange={(val) => setEmail(val)}
                autoComplete="email"
                placeholder="example@mail.com"
              />
              <TextField
                label="Create Password"
                type="password"
                value={password}
                onChange={(val) => setPassword(val)}
                helpText="Kam se kam 6 characters use karein."
              />

              <Box paddingBlockStart="200">
                {/* Lavender style button using Polaris primary */}
                <Button 
                  variant="primary" 
                  size="large" 
                  fullWidth 
                  onClick={handleSignup}
                  loading={loading}
                >
                  Sign Up
                </Button>
              </Box>

              <Box textAlign="center" paddingBlockStart="400">
                <Text as="p">
                  Pehle se account hai? 
                  <Link to="/login" style={{ 
                    marginLeft: '8px', 
                    color: '#6b21a8', // Lavender theme se match karta deep purple
                    textDecoration: 'none', 
                    fontWeight: 'bold' 
                  }}>
                    Login karein
                  </Link>
                </Text>
              </Box>
            </FormLayout>
          </Box>
        </Card>
      </Page>
    </div>
  );
}