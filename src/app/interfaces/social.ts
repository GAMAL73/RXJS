export interface Social{
  userId: number;
  id: number;
  title: string;
  body: string;
}
export interface Comment extends Social {
    postId: number;
    email: string;

}
