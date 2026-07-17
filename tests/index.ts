import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database tests...\n');

  // Test 1: Create a user
  console.log('Test 1: Creating a user...');
  const user = await prisma.user.create({
    data: {
      email: 'test@example.com',
      name: 'Test User'
    }
  });
  console.log('✓ User created:', user);

  // Test 2: Create a profile for the user
  console.log('\nTest 2: Creating a profile...');
  const profile = await prisma.profile.create({
    data: {
      userId: user.id,
      bio: 'This is a test bio',
      avatar: 'https://example.com/avatar.jpg'
    }
  });
  console.log('✓ Profile created:', profile);

  // Test 3: Create a post
  console.log('\nTest 3: Creating a post...');
  const post = await prisma.post.create({
    data: {
      title: 'Test Post',
      content: 'This is test content',
      published: true,
      authorId: user.id
    }
  });
  console.log('✓ Post created:', post);

  // Test 4: Create tags
  console.log('\nTest 4: Creating tags...');
  const tag1 = await prisma.tag.create({
    data: { name: 'typescript' }
  });
  const tag2 = await prisma.tag.create({
    data: { name: 'prisma' }
  });
  console.log('✓ Tags created:', { tag1, tag2 });

  // Test 5: Link post to tags (many-to-many)
  console.log('\nTest 5: Linking post to tags...');
  const postTag1 = await prisma.postTag.create({
    data: {
      postId: post.id,
      tagId: tag1.id
    }
  });
  const postTag2 = await prisma.postTag.create({
    data: {
      postId: post.id,
      tagId: tag2.id
    }
  });
  console.log('✓ Post linked to tags:', { postTag1, postTag2 });

  // Test 6: Create a comment
  console.log('\nTest 6: Creating a comment...');
  const comment = await prisma.comment.create({
    data: {
      content: 'This is a test comment',
      postId: post.id,
      authorId: user.id
    }
  });
  console.log('✓ Comment created:', comment);

  // Test 7: Query with relations
  console.log('\nTest 7: Querying user with all relations...');
  const userWithRelations = await prisma.user.findUnique({
    where: { id: user.id },
    include: {
      profile: true,
      posts: {
        include: {
          comments: true,
          tags: {
            include: {
              tag: true
            }
          }
        }
      },
      comments: true
    }
  });
  console.log('✓ User with relations:', JSON.stringify(userWithRelations, null, 2));

  // Test 8: Cleanup
  console.log('\nTest 8: Cleaning up test data...');
  await prisma.comment.deleteMany();
  await prisma.postTag.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.post.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();
  console.log('✓ Test data cleaned up');

  console.log('\n✅ All tests completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Test failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
