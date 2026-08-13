import RevenueAnalytics from "./RevenueAnalytics";
import TopPerformingBranches from "./TopPerformingBranches";
import BookingsOverview from "./BookingsOverview";
import RevenueByPaymentMode from "./RevenueByPaymentMode";
import AnalyticsFilterBar from "./AnalyticsFilterBar";

const AnalyticsMiddleSection = () => {
  return (
    <div className="p-4">
      <div className="grid grid-cols-2 gap-4">
        {/* Filter Bar — spans full width (both columns) */}
        <div className="col-span-2">
          <AnalyticsFilterBar />
        </div>

        {/* Charts */}
        <RevenueAnalytics />
        <TopPerformingBranches />
        <BookingsOverview />
        {/* <RevenueByPaymentMode /> */}
      </div>
    </div>
  );
};

export default AnalyticsMiddleSection;