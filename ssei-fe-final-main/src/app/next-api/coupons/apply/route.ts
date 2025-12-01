import { NextRequest, NextResponse } from 'next/server';

interface Coupon {
  id: number;
  name: string;
  type: string;
  value: number;
  expire_at: number;
  timecreated: number;
  timemodified: number;
  is_expired: boolean;
}

export async function POST(request: NextRequest) {
  try {
    // Parse the request body
    const body = await request.json();
    const { courseId, couponCode } = body;

    // Validate required fields
    if (!courseId || !couponCode) {
      return NextResponse.json(
        { error: 'Missing courseId or couponCode' },
        { status: 400 }
      );
    }

    // Get coupons from Moodle
    const coupons: Coupon[] = await getCoupons(courseId);

    // Find the coupon by name (case insensitive)
    const coupon = coupons.find(
      c => c.name.toLowerCase() === couponCode.toLowerCase()
    );
    console.log('Coupon found:', coupon);


    if(!coupon){
      return NextResponse.json(
        { 
          success: false, 
          message: 'No Coupon found with the provided code' 
        },
        { status: 400 }
      );
    }


    // Check if coupon exists and is not expired
    // if (!coupon || coupon.is_expired) {
    //   return NextResponse.json(
    //     { 
    //       success: false, 
    //       message: 'Invalid or expired coupon code' 
    //     },
    //     { status: 400 }
    //   );
    // }

    // Return success with coupon details
    return NextResponse.json({
      success: true,
      message: 'Coupon applied successfully',
      coupon: {
        id: coupon.id,
        name: coupon.name,
        type: coupon.type,
        value: coupon.value
      }
    });
  } catch (error) {
    console.error('API route error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error' 
      },
      { status: 500 }
    );
  }
}

async function getCoupons(courseId: string) {
  const params = new URLSearchParams();
  params.append('wstoken', '6ed5647e0a06379844961c4ffa1cdeaf');
  params.append('wsfunction', 'local_coupons_get_coupons_by_course');
  params.append('courseid', courseId.toString());
  params.append('moodlewsrestformat', 'json');
  
  try {
    const response = await fetch('https://lms.autogpt.tools/webservice/rest/server.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params.toString()
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Moodle API response:', data);
    return data;
  } catch (err: any) {
    console.error('Error fetching coupons:', err.response?.data || err.message);
    throw new Error('Failed to fetch coupons');
  }
}