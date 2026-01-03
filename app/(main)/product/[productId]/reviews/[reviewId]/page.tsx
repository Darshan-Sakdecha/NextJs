export default async function ReviewDetails({ params }: { params: Promise<{ reviewId: string; productId: string }> }) {
    const { productId, reviewId } = await params;
    return (
        <>
            <h1>ReviewId is {reviewId} for product {productId}</h1>
        </>
    );
} 