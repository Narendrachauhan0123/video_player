import api from "api";
import { API_ENDPOINTS } from "api/endpoints";
// import { IModule } from "interfaces/course";
import { IAttempt,  QuizAttemptReview } from "interfaces/quiz";


export async function getUserQuizAttempts(quizId: number): Promise<IAttempt[]> {
  const response = await api.get(API_ENDPOINTS.baseUrl, {
    params: {
      wsfunction: 'mod_quiz_get_user_attempts',
      quizid: quizId.toString(),
      userid: 0,
      status:'all'
    }
  });
  return response.data.attempts || [];
}

export async function startQuizAttempt(quizId: number) {
  const response = await api.get('', {
    params: {
      wsfunction: 'mod_quiz_start_attempt',
    //   moodlewsrestformat: 'json',
      quizid: quizId.toString()
    }
  });
  return response.data;
}

export async function getQuizAttemptReview(attemptId: number): Promise<QuizAttemptReview> {
  const response = await api.get(API_ENDPOINTS.baseUrl, {
    params: {
      wsfunction: 'mod_quiz_get_attempt_review',
    //   moodlewsrestformat: 'json',
      attemptid: attemptId.toString()
    }
  });
  
  return response.data;
}

export async function getAttemptData(attemptId:number=8,page=0){
 const response = await api.get('', {
    params: {
      wsfunction: 'mod_quiz_get_attempt_data',
      attemptid: attemptId.toString(),
      page:page
    }
  });
  return response.data;
}


export async function getQuizDetails(quizId: number) {
  const response = await api.get(API_ENDPOINTS.baseUrl, {
    params: {
      wsfunction: 'mod_quiz_get_quizzes_by_courses',
      moodlewsrestformat: 'json',
      courseids: [quizId]
    }
  });
  return response.data;
}
export async function saveQuizAnswers(
  attemptId: number,
  answer: { name: string; value: string },
  sequencecheck?: number
) {
  const form = new FormData();
  // form.append("wstoken", "67cf3b7bb0cf5abf4ecfb64eb80b9409");
  form.append("wsfunction", "mod_quiz_save_attempt");
  form.append("moodlewsrestformat", "json");
  form.append("attemptid", attemptId.toString());
  // Moodle expects this nested format
  form.append("data[0][name]", answer.name);
  form.append("data[0][value]", answer.value);
  // Also send the corresponding sequencecheck if provided, required by Moodle to accept responses
  if (sequencecheck !== undefined) {
    // Try to infer the slot from the answer name e.g. q36:1_answer -> slot 36
    const slotMatch = /^q(\d+):/.exec(answer.name);
    if (slotMatch) {
      const slot = slotMatch[1];
      form.append("data[1][name]", `q${slot}:sequencecheck`);
      form.append("data[1][value]", String(sequencecheck));
    }
  }
  const response = await api.post(API_ENDPOINTS.baseUrl, form, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
}

async function saveQAS(attemptid: string, answers: Record<string, string> = {},sequencecheck:number=1) {
  const body: Record<string, string> = {
    wsfunction: "mod_quiz_save_attempt",
    attemptid,
    moodlewsrestformat: "json",
  }
  
  let i = 0;
  for (const [name, value] of Object.entries(answers)) {
    if (value !== undefined && value !== null && value !== '') {
      console.log(`Adding answer ${i}: ${name} = ${value}`);
      
      // Add the answer
      body[`data[${i}][name]`] = name;
      body[`data[${i}][value]`] = String(value);
      i++;
      
      // Add corresponding sequencecheck for each answer
      // Extract slot number from answer name (e.g., q62:1_answer -> 62:1)
      const slotMatch = /^q(\d+):(\d+)_/.exec(name);
      if (slotMatch) {
        const slot = slotMatch[1];
        const questionNumber = slotMatch[2];
        const sequencecheckName = `q${slot}:${questionNumber}_:sequencecheck`;
        console.log(`Adding sequencecheck ${i}: ${sequencecheckName} = 1`);
        body[`data[${i}][name]`] = sequencecheckName;
        body[`data[${i}][value]`] = String(sequencecheck);
        i++;
      }
    }
  }
  
  try {
    const response = await api.post(
      API_ENDPOINTS.baseUrl,
      new URLSearchParams(body),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    console.log("✅ Save Attempt Response:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("❌ Error saving attempt:", error.response?.data || error.message);
    throw error;
  }
}

export async function processQuizAttempt(
  attemptId: number,
  answers: Record<string, any> = {}
) {
  await saveQAS(String(attemptId),answers)
  const form = new FormData();
  form.append("wsfunction", "mod_quiz_process_attempt");
  form.append("moodlewsrestformat", "json");
  form.append("attemptid", attemptId.toString());
  form.append("finishattempt", "1");
  const response = await api.post(API_ENDPOINTS.baseUrl, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}

export async function attemptQuiz(instance:number):Promise<[IAttempt[],IAttempt]> {
  try {
    const attempts = await getUserQuizAttempts(instance);
    const inprogress = attempts.find(attempt => attempt.state === 'inprogress');
    if(inprogress) return [attempts,inprogress]
    return [attempts,(await startQuizAttempt(instance)).attempt]
  } catch (error) {
    console.error('Error in quiz workflow:', error);
    throw error;
  }
}

