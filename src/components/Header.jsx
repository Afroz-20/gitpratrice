function Header({ title, remaining, total }) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <p className="subtitle">
        {total === 0
          ? 'Nothing to do yet. Add your first task!'
          : `${remaining} of ${total} task${total === 1 ? '' : 's'} left`}
      </p>
    </header>
  );
}

export default Header;
