'use client'

import {
    Box,
    Heading,
    Container,
    Text,
    Stack,
    FormControl,
    FormLabel,
    Input,
    Button,
    useToast,
    Link as ChakraLink,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { api } from '@/lib/api';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/auth/forgot-password', { email });
            toast({
                title: "OTP Sent!",
                description: "If an account exists with that email, we've sent a recovery code.",
                status: "success",
                duration: 5000,
                isClosable: true,
            });
            // Store email in local storage or pass as query param for reset-password
            router.push(`/reset-password?email=${encodeURIComponent(email)}`);
        } catch (err) {
            toast({
                title: "Error",
                description: err.message || "Failed to send reset code.",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box minH="100vh" display="flex" flexDirection="column">
            <Navbar />
            <Container maxW="container.sm" py={20} flex="1">
                <Box p={8} bg="white" boxShadow="xl" borderRadius="xl" border="1px solid" borderColor="gray.100">
                    <Stack spacing={6}>
                        <Box textAlign="center">
                            <Heading size="lg" mb={2}>Forgot Password?</Heading>
                            <Text color="gray.600">Enter your email and we'll send you an OTP to reset your password.</Text>
                        </Box>

                        <form onSubmit={handleSubmit}>
                            <Stack spacing={4}>
                                <FormControl isRequired>
                                    <FormLabel>Email Address</FormLabel>
                                    <Input
                                        type="email"
                                        placeholder="your@email.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </FormControl>
                                <Button
                                    type="submit"
                                    colorScheme="purple"
                                    size="lg"
                                    isLoading={loading}
                                    loadingText="Sending OTP..."
                                >
                                    Send Recover Code
                                </Button>
                            </Stack>
                        </form>

                        <Text textAlign="center" fontSize="sm">
                            Remember your password? <ChakraLink as={Link} href="/login" color="brand.500" fontWeight="bold">Log in here</ChakraLink>
                        </Text>
                    </Stack>
                </Box>
            </Container>
            <Footer />
        </Box>
    );
}
