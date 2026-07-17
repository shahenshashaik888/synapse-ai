import streamlit as st
import requests
import json
from streamlit_option_menu import option_menu
from PyPDF2 import PdfReader
from docx import Document
from gtts import gTTS
from io import BytesIO
from st_audiorec import st_audiorec
import speech_recognition as sr
import base64
import os

# --- Helper Functions ---
def get_pdf_text(pdf_docs):
    text = ""
    for pdf in pdf_docs:
        pdf_reader = PdfReader(pdf)
        for page in pdf_reader.pages:
            text += page.extract_text()
    return text

def get_docx_text(docx_files):
    text = ""
    for docx in docx_files:
        doc = Document(docx)
        for para in doc.paragraphs:
            text += para.text + "\n"
    return text

def speech_to_text(audio_data):
    recognizer = sr.Recognizer()
    try:
        with sr.AudioFile(BytesIO(audio_data)) as source:
            audio = recognizer.record(source)
        text = recognizer.recognize_google(audio)
        return text
    except sr.UnknownValueError:
        return "[Could not understand audio]"
    except sr.RequestError as e:
        return f"[API Error; {e}]"
    except Exception as e:
        return f"[Speech to Text Error: {e}]"

def stream_ollama(user_input, model_name, system_prompt):
    full_prompt = f"{system_prompt}\n\nUser: {user_input}"
    try:
        response = requests.post(
            "http://localhost:11434/api/generate",
            json={"model": model_name, "prompt": full_prompt, "stream": True},
            stream=True,
            timeout=60
        )
        if response.status_code != 200:
            yield f"Ollama API error: {response.status_code} - {response.text}"
            return
        for line in response.iter_lines():
            if line:
                try:
                    data = json.loads(line.decode("utf-8"))
                    if data.get("done", False):
                        break
                    token = data.get("response", "")
                    if token:
                        yield token
                except json.JSONDecodeError:
                    continue
                except Exception as e:
                    yield f"[Stream error: {e}]"
    except requests.exceptions.RequestException as e:
        yield f"[Connection error: {e}]"

# --- Streamlit UI ---
st.set_page_config(page_title="AI Career Assistant", layout="wide", page_icon="🔮")

# --- Custom CSS ---
st.markdown(
    """
    <style>
    body, .stApp {
        background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
        background-size: 400% 400%;
        animation: gradient 15s ease infinite;
        color: #f0f0f0;
        font-family: "Segoe UI", sans-serif;
    }
    @keyframes gradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }

    .block-container { padding: 2rem 3rem; }
    h1, h2 { color: #ffffff; text-shadow: 2px 2px 8px rgba(0,0,0,0.5); }
    [data-testid="stSidebar"] { display: none; }

    .stChatMessage {
        max-width: 80%;
        border-radius: 20px;
        padding: 12px 18px;
        margin: 8px 0 !important;
        font-size: 15px;
        line-height: 1.5;
        box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .stChatMessage.user { background-color: #6a0dad; color: white; margin-left: auto; }
    .stChatMessage.assistant { background-color: #2b2b4b; color: #f0f0f0; margin-right: auto; }

    .stChatInput > div[data-baseweb="base-input"] {
        background-color: rgba(20, 20, 40, 0.8);
        border-radius: 25px;
        border: 1px solid #6a0dad;
        color: #ffffff;
    }
    .stChatInput textarea { color: #ffffff !important; }

    /* Sleek Audio Container */
    .audio-container {
        display: flex;
        align-items: center;
        gap: 10px;
        background: rgba(30, 30, 50, 0.7);
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 12px;
        padding: 0.5rem 1rem;
        margin-top: 8px;
    }
    .audio-container audio {
        flex-grow: 1;
        outline: none;
        border-radius: 10px;
    }
    .audio-container .close-btn {
        background: transparent;
        border: none;
        color: #ff4d4d;
        font-size: 18px;
        cursor: pointer;
        transition: color 0.2s;
    }
    .audio-container .close-btn:hover { color: #ff1a1a; }

    /* Recorder container fix */
    .recorder-box {
        background: rgba(20,20,40,0.85);
        border: 1px solid rgba(255,255,255,0.15);
        border-radius: 14px;
        padding: 1rem;
        margin-top: 1rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    }
    </style>
    """,
    unsafe_allow_html=True
)

# --- App Title ---
st.title("🔮 AI Career Assistant")

assistant_choice = option_menu(
    menu_title=None,
    options=["Resume Helper", "Interview Prep"],
    icons=["file-earmark-person-fill", "mic-fill"],
    orientation="horizontal",
)

# --- Resume Helper Logic ---
if assistant_choice == "Resume Helper":
    if 'interview_started' in st.session_state:
        del st.session_state.interview_started

    model_to_use = "llama3.1"
    assistant_title = "Llama Resume Helper"
    system_prompt = (
        "You are an expert resume writing assistant. "
        "Analyze the provided resume text and the user's request to offer specific, actionable advice. "
        "If no resume is provided, give general resume advice. "
        "If the question is not related to resumes, politely respond: "
        "'I am here to help with resume questions only.'"
    )
    chat_history_key = "messages_llama"

    st.header(f"Chatting with: **{assistant_title}**")

    if chat_history_key not in st.session_state:
        st.session_state[chat_history_key] = [
            {"role": "assistant", "content": "Hello! Upload your resume (PDF or DOCX) and I'll help you improve it."}
        ]
        st.session_state.resume_text = ""

    uploaded_files = st.file_uploader(
        "Upload your resume to get started...", 
        type=["pdf", "docx"], 
        accept_multiple_files=True,
        key="resume_uploader"
    )

    if uploaded_files:
        with st.spinner("Analyzing resume..."):
            pdf_files = [f for f in uploaded_files if f.type == "application/pdf"]
            docx_files = [f for f in uploaded_files if "word" in f.type]

            resume_text = ""
            if pdf_files: resume_text += get_pdf_text(pdf_files)
            if docx_files: resume_text += get_docx_text(docx_files)

            st.session_state.resume_text = resume_text
            st.success("Resume processed! Ask me anything about how to improve it.")

    st.markdown("---")

    for i, message in enumerate(st.session_state.get(chat_history_key, [])):
        with st.chat_message(message["role"]):
            st.markdown(message["content"])

    if prompt := st.chat_input("💬 Ask me anything..."):
        final_prompt = prompt
        if st.session_state.get("resume_text"):
            final_prompt = f"Based on this resume:\n---\n{st.session_state.resume_text}\n---\nUser Question: {prompt}"

        st.session_state[chat_history_key].append({"role": "user", "content": prompt})

        with st.chat_message("user"):
            st.markdown(prompt)

        with st.chat_message("assistant"):
            response_placeholder = st.empty()
            full_response = ""
            for token in stream_ollama(final_prompt, model_to_use, system_prompt):
                full_response += token
                response_placeholder.markdown(full_response + "▌")
            response_placeholder.markdown(full_response)

        st.session_state[chat_history_key].append({"role": "assistant", "content": full_response})
        st.rerun()

# --- Interview Prep Logic ---
else:
    model_to_use = "mistral"
    assistant_title = "Mistral Interview Prep"
    chat_history_key = "messages_mistral"

    st.header(f"**{assistant_title}**")

    if 'interview_started' not in st.session_state:
        st.subheader("First, tell me about the interview you're preparing for:")

        job_title = st.text_input("Job Title", placeholder="e.g., Senior Python Developer")
        company_name = st.text_input("Company Name", placeholder="e.g., Google")

        if st.button("Start Mock Interview", use_container_width=True):
            if job_title and company_name:
                st.session_state.interview_started = True
                st.session_state.job_title = job_title
                st.session_state.company_name = company_name

                st.session_state.system_prompt = (
                    f"You are an expert interviewer conducting a mock interview for a '{job_title}' role at '{company_name}'. "
                    "Your goal is to simulate a real interview. Ask a mix of behavioral, "
                    "technical, and company-specific questions. Start by greeting the user."
                )

                st.session_state[chat_history_key] = [
                    {"role": "assistant", "content": f"Hello! I'll be your interviewer today for the {job_title} position at {company_name}. Let's begin. To start, can you tell me a bit about yourself and why you're interested in this role?"}
                ]
                st.rerun()
            else:
                st.warning("Please provide both a job title and a company name.")

    else:
        st.subheader(f"Mock Interview for: **{st.session_state.job_title}** at **{st.session_state.company_name}**")

        if st.button("⬅️ Start a New Interview"):
            del st.session_state.interview_started
            del st.session_state.job_title
            del st.session_state.company_name
            del st.session_state[chat_history_key]
            st.rerun()

        st.markdown("---")

        if 'playing_audio_index' not in st.session_state:
            st.session_state.playing_audio_index = None

        for i, message in enumerate(st.session_state.get(chat_history_key, [])):
            with st.chat_message(message["role"]):
                st.markdown(message["content"])

                if message["role"] == "assistant" and message["content"]:
                    if st.session_state.playing_audio_index == i:
                        try:
                            with st.spinner("🔊 Generating audio..."):
                                tts = gTTS(text=message["content"], lang='en', slow=False)
                                audio_bytes = BytesIO()
                                tts.write_to_fp(audio_bytes)
                                audio_bytes.seek(0)

                                audio_base64 = base64.b64encode(audio_bytes.read()).decode()

                                st.markdown(
                                    f"""
                                    <div class="audio-container">
                                        <audio controls autoplay>
                                            <source src="data:audio/mp3;base64,{audio_base64}" type="audio/mp3">
                                        </audio>
                                        <form action="" method="get">
                                            <button class="close-btn" type="submit">✖</button>
                                        </form>
                                    </div>
                                    """,
                                    unsafe_allow_html=True
                                )
                        except Exception as e:
                            st.error(f"Could not generate audio: {e}")
                            st.session_state.playing_audio_index = None
                    else:
                        if st.button("▶️ Listen", key=f"listen_btn_{i}"):
                            st.session_state.playing_audio_index = i
                            st.rerun()

        # --- Voice Recorder Section ---
        st.markdown('<div class="recorder-box">🎤 Speak your answer below:</div>', unsafe_allow_html=True)
        audio_data = st_audiorec()

        prompt = None
        if audio_data:
            with st.spinner("Transcribing your voice..."):
                prompt = speech_to_text(audio_data)

        if not prompt:
            text_prompt = st.chat_input("💬 Your answer...")
            if text_prompt:
                prompt = text_prompt

        if prompt:
            st.session_state[chat_history_key].append({"role": "user", "content": prompt})
            st.rerun()

        last_message = st.session_state[chat_history_key][-1] if st.session_state[chat_history_key] else {}

        if last_message.get("role") == "user":
            with st.chat_message("assistant"):
                response_placeholder = st.empty()
                full_response = ""
                system_prompt = st.session_state.system_prompt
                for token in stream_ollama(last_message["content"], model_to_use, system_prompt):
                    full_response += token
                    response_placeholder.markdown(full_response + "▌")
                response_placeholder.markdown(full_response)

            st.session_state[chat_history_key].append({"role": "assistant", "content": full_response})
            st.rerun()
