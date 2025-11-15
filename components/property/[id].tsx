import { PROPERTYLISTINGSAMPLE } from "@/constants/index"; 
import { useRouter } from "next/router"; [8]
import PropertyDetail from "@/components/property/PropertyDetail"; 
import BookingSection from "@/components/property/BookingSection"; 
import ReviewSection from "@/components/property/ReviewSection";   


export default function PropertyPage() {

    const router = useRouter();
    const { id } = router.query;

    // Find the property based on the ID [8]
    const property = PROPERTYLISTINGSAMPLE.find((item) => item.name === id);

    if (!property) return <div>Property not found</div>;

    // Assuming property.reviews and property.price exist for component props:
    const reviews = property.reviews || []; 
    const price = property.price || 0;     


    
    return (
        <div className="responsive-container">

            {/* Main Property Details Section */}
            <PropertyDetail property={property} /> 
            <div className="detail-layout">

                {/* The main content area */}
                <div className="main-content">
                </div>

                {/* Booking section on the right [7] */}
                <aside className="booking-sidebar">
                    <BookingSection price={price} />
                </aside>
            </div>

            {/* Review Section */}
            <div className="review-area">
                <ReviewSection reviews={reviews} />
            </div>

        </div>
    );
}