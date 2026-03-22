function Notifications() {
  const notifications = 2; 

  return (
    <div>
      {notifications > 0 && <p>Vous avez des notifications</p>}
    </div>
  );
}

export default Notifications;