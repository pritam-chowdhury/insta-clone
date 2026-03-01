export const currentUser = {
  id: 'me',
  username: 'antigravity_dev',
  fullName: 'Antigravity Developer',
  avatar: 'https://i.pravatar.cc/150?u=antigravity',
};

export const users = [
  {
    id: 1,
    username: 'johndoe',
    fullName: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?u=1',
    isFollowing: false,
  },
  {
    id: 2,
    username: 'jane_smith',
    fullName: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?u=2',
    isFollowing: true,
  },
  {
    id: 3,
    username: 'travel_junkie',
    fullName: 'Mike Ross',
    avatar: 'https://i.pravatar.cc/150?u=3',
    isFollowing: false,
  },
  {
    id: 4,
    username: 'code_wizard',
    fullName: 'Sarah Connor',
    avatar: 'https://i.pravatar.cc/150?u=4',
    isFollowing: true,
  },
  {
    id: 5,
    username: 'photo_master',
    fullName: 'David Lens',
    avatar: 'https://i.pravatar.cc/150?u=5',
    isFollowing: false,
  },
];

export const stories = [
  { id: 'me', user: currentUser, isSeen: false, isOwn: true },
  ...users.map(user => ({
    id: user.id,
    user: user,
    isSeen: Math.random() > 0.8, // Some seen
  }))
];

const generatePosts = () => {
  const allUsers = [currentUser, ...users];
  return Array.from({ length: 1000 }, (_, i) => {
    const user = allUsers[Math.floor(Math.random() * allUsers.length)];
    return {
      id: 100 + i,
      user: user,
      image: `https://picsum.photos/600/${500 + Math.floor(Math.random() * 300)}?random=${i}`,
      likes: Math.floor(Math.random() * 5000),
      caption: `Generated post #${i + 1} with some awesome content! 🚀 #generated #instagramclone`,
      timestamp: `${Math.floor(Math.random() * 24)}h`,
      comments: Math.floor(Math.random() * 20),
      commentsList: Array.from({ length: Math.floor(Math.random() * 20) }, (_, j) => ({
        id: `comment-${i}-${j}`,
        user: allUsers[Math.floor(Math.random() * allUsers.length)],
        text: `This is a test comment #${j + 1} 🔥`,
        timestamp: `${Math.floor(Math.random() * 24)}h`,
      })),
      isLiked: Math.random() > 0.5,
      isSaved: Math.random() > 0.8,
    };
  });
};

export const posts = generatePosts();

export const suggestions = users.filter(u => !u.isFollowing).slice(0, 5);
