import CreatePost from "./components/post/CreatePost";
import OrderBy from "./components/post/OrderBy";
import PostList from "./components/post/PostList";
import SearchInput from "./components/post/SearchInput";
import { POST } from "./constants/post.constant";

export default function HomePage() {
  return (
    <div>
      <h1 className="text-3xl text-center font-semibold">{POST.title}</h1>
      <SearchInput />
      <CreatePost />
      <OrderBy />
      <PostList />
    </div>
  );
}
