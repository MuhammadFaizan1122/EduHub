'use client'

import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Text,
  Flex,
  useColorModeValue,
} from '@chakra-ui/react';
import Link from 'next/link';

export default function Footer() {
  return (
    <Box
      bg="gray.900"
      color="white"
      mt="auto"
    >
      <Container as={Stack} maxW={'6xl'} py={10}>
        <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} spacing={8}>
          <Stack align={'flex-start'}>
            <Text fontWeight={'500'} fontSize={'lg'} mb={2}>EduFlow Business</Text>
            <Link href={'/business'}>Upskill your team</Link>
            <Link href={'/teach'}>Teach on EduFlow</Link>
            <Link href={'/support'}>Get the app</Link>
          </Stack>
          <Stack align={'flex-start'}>
            <Text fontWeight={'500'} fontSize={'lg'} mb={2}>Company</Text>
            <Link href={'/about'}>About us</Link>
            <Link href={'/careers'}>Careers</Link>
            <Link href={'/blog'}>Blog</Link>
          </Stack>
          <Stack align={'flex-start'}>
            <Text fontWeight={'500'} fontSize={'lg'} mb={2}>Support</Text>
            <Link href={'/support'}>Help and Support</Link>
            <Link href={'/affiliate'}>Affiliate</Link>
          </Stack>
        </SimpleGrid>
      </Container>
      <Box
        borderTopWidth={1}
        borderStyle={'solid'}
        borderColor="gray.700"
      >
        <Container
          as={Stack}
          maxW={'6xl'}
          py={4}
          direction={{ base: 'column', md: 'row' }}
          spacing={4}
          justify={{ md: 'space-between' }}
          align={{ md: 'center' }}
        >
          <Text fontWeight={800} fontSize="lg">
            Edu<Text as="span" color="brand.500">Flow</Text>
          </Text>
          <Text>© 2026 EduFlow, Inc. All rights reserved</Text>
        </Container>
      </Box>
    </Box>
  );
}
