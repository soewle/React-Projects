export default function User({ user }: { user: any }) {
  const {
    avatar_url,
    followers,
    following,
    public_repos,
    name,
    login,
    created_at,
  } = user;

  const createdDate = new Date(created_at);

  return (
    <div className="user">
      <div>
        <img src={avatar_url} className="avatar" alt="User" />
      </div>
      <div className="name-container">
        <a href={`https://github.com/${login}`}>{name || login}</a>
        <p>
          Usuário entrou em{" "}
          {`${createdDate.getDate()} ${createdDate.toLocaleString("en-us", {
            month: "short",
          })} ${createdDate.getFullYear()}`}
        </p>
      </div>
      <div className="profile-info">
        <div>
          <p>Repósitorios Públicos</p>
          <p>{public_repos}</p>
        </div>
        <div>
          <p>Seguidores</p>
          <p>{followers}</p>
        </div>
        <div>
          <p>Seguindo</p>
          <p>{following}</p>
        </div>
      </div>
    </div>
  );
}
