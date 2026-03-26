'use client'

import {
    Box,
    Flex,
    Input,
    InputGroup,
    InputLeftElement,
    Link as ChakraLink,
    Button,
    Avatar,
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    MenuDivider,
    Container,
    Text,
    useColorModeValue,
    IconButton,
    Collapse,
    useDisclosure,
} from '@chakra-ui/react';
import { SearchIcon, HamburgerIcon, CloseIcon, ChevronDownIcon } from '@chakra-ui/icons';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/api';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const { user, token, logout } = useAuth();
    const [profile, setProfile] = useState(null);
    const { isOpen, onToggle } = useDisclosure();

    useEffect(() => {
        if (token) {
            api.get('/user/my-profile', token)
                .then(data => setProfile(data[0]))
                .catch(err => console.error(err));
        }
    }, [token]);

    return (
        <Box>
            <Flex
                bg={useColorModeValue('white', 'gray.800')}
                color={useColorModeValue('gray.600', 'white')}
                minH={'72px'}
                py={{ base: 2 }}
                px={{ base: 4 }}
                borderBottom={1}
                borderStyle={'solid'}
                borderColor={useColorModeValue('gray.200', 'gray.900')}
                align={'center'}
                position="sticky"
                top="0"
                zIndex="10"
            >
                <Container maxW="container.xl" display="flex" alignItems="center">
                    <Flex flex={{ base: 1, md: 'auto' }} ml={{ base: -2 }} display={{ base: 'flex', md: 'none' }}>
                        <IconButton
                            onClick={onToggle}
                            icon={isOpen ? <CloseIcon w={3} h={3} /> : <HamburgerIcon w={5} h={5} />}
                            variant={'ghost'}
                            aria-label={'Toggle Navigation'}
                        />
                    </Flex>

                    <Flex flex={{ base: 1 }} justify={{ base: 'center', md: 'start' }} align="center">
                        <Link href="/" passHref>
                            <Text
                                fontFamily={'heading'}
                                fontWeight={800}
                                fontSize="xl"
                                color={useColorModeValue('gray.800', 'white')}
                                _hover={{ textDecoration: 'none' }}
                            >
                                Edu<Text as="span" color="brand.500">Flow</Text>
                            </Text>
                        </Link>

                        <Flex display={{ base: 'none', md: 'flex' }} ml={10} flex={1}>
                            <InputGroup maxW="600px">
                                <InputLeftElement pointerEvents="none">
                                    <SearchIcon color="gray.300" />
                                </InputLeftElement>
                                <Input
                                    type="text"
                                    placeholder="Search for anything..."
                                    borderRadius="full"
                                    bg="gray.50"
                                    _focus={{ bg: 'white', borderColor: 'brand.500' }}
                                />
                            </InputGroup>
                        </Flex>
                    </Flex>

                    <Flex align="center" gap={4}>
                        <ChakraLink
                            as={Link}
                            href="/courses"
                            display={{ base: 'none', md: 'inline-flex' }}
                            fontSize={'sm'}
                            fontWeight={500}
                            _hover={{ color: 'brand.500' }}
                        >
                            Courses
                        </ChakraLink>

                        {user ? (
                            <Flex align="center" gap={4}>
                                <ChakraLink
                                    as={Link}
                                    href="/dashboard"
                                    display={{ base: 'none', md: 'inline-flex' }}
                                    fontSize={'sm'}
                                    fontWeight={500}
                                >
                                    Dashboard
                                </ChakraLink>
                                <Menu>
                                    <MenuButton as={Button} rounded={'full'} variant={'link'} cursor={'pointer'} minW={0}>
                                        <Avatar
                                            size={'sm'}
                                            name={user?.email?.toUpperCase()}
                                            src={profile?.dp ? `http://localhost:3000/${profile.dp}` : undefined}
                                        />
                                    </MenuButton>
                                    <MenuList zIndex="20">
                                        <Box px={4} py={2}>
                                            <Text fontWeight="bold">{user.email}</Text>
                                        </Box>
                                        <MenuDivider />
                                        <MenuItem as={Link} href="/dashboard">Dashboard</MenuItem>
                                        <MenuItem as={Link} href="/profile">My Profile</MenuItem>
                                        <MenuDivider />
                                        <MenuItem onClick={logout} color="red.500">Logout</MenuItem>
                                    </MenuList>
                                </Menu>
                            </Flex>
                        ) : (
                            <Flex gap={2}>
                                <Button
                                    as={Link}
                                    href="/login"
                                    fontSize={'sm'}
                                    fontWeight={600}
                                    variant={'ghost'}
                                >
                                    Log In
                                </Button>
                                <Button
                                    as={Link}
                                    href="/register"
                                    display={{ base: 'none', md: 'inline-flex' }}
                                    fontSize={'sm'}
                                    fontWeight={600}
                                    color={'white'}
                                    bg={'gray.900'}
                                    _hover={{ bg: 'gray.700' }}
                                >
                                    Sign Up
                                </Button>
                            </Flex>
                        )}
                    </Flex>
                </Container>
            </Flex>

            <Collapse in={isOpen} animateOpacity>
                <Box display={{ md: 'none' }} bg="white" p={4} borderBottom={1} borderStyle="solid" borderColor="gray.200">
                    <VStack align="start" spacing={4}>
                        <Link href="/courses">Courses</Link>
                        {user && <Link href="/dashboard">Dashboard</Link>}
                        {user && <Link href="/profile">Profile</Link>}
                    </VStack>
                </Box>
            </Collapse>
        </Box>
    );
}

// Simple VStack for the collapse since I didn't import it
function VStack({ children, align, spacing }) {
    return <Flex direction="column" align={align} gap={spacing}>{children}</Flex>
}