import { useLocation } from "react-router-dom";
import { BackButton } from "../../components/BackButton.jsx";
import { PageCard } from "../../components/PageCard.jsx";

export function RentSuccessPage() {
  const { state } = useLocation();
  const bookID = state?.bookID;
  const userName = state?.userName;
  const dueDate = state?.dueDate;

  return (
    <PageCard size="md">
      <h1 className="success-title">Book Rented Successfully!</h1>

      {bookID && userName && (
        <div className="summary-box">
          <p>
            Book: <strong>{bookID}</strong>
          </p>
          <p>
            Rented To: <strong>{userName}</strong>
          </p>
          <p>
            Due Date: <strong>{dueDate}</strong>
          </p>
        </div>
      )}

      <BackButton to="/rent-book" label="Rent Another Book" variant="blue" />
      <BackButton to="/staff-dashboard" label="Back to Staff Dashboard" />
    </PageCard>
  );
}
