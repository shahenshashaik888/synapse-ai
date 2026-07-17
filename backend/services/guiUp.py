import streamlit as st
import requests
import json
from streamlit_option_menu import option_menu 

# --- Stream from Ollama ---
def stream_ollama(user_input, model_name, system_prompt):
    """Stream responses from Ollama API safely."""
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


# --- Streamlit UI (with Bar-Style Menu) ---

st.set_page_config(page_title="AI Career Assistant", layout="wide", page_icon="🔮")

# --- Custom CSS for Theme and New Menu ---
st.markdown(
    """
    <style>
    /* Animated Gradient Background */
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

    /* Main Container Padding */
    .block-container {
        padding: 2rem 3rem;
    }
    
    /* Title Styling */
    h1, h2 {
        color: #ffffff;
        text-shadow: 2px 2px 8px rgba(0,0,0,0.5);
    }

    /* Remove Sidebar spacing */
    [data-testid="stSidebar"] {
        display: none;
    }

    /* --- Custom styling for the new option-menu bars --- */
    .nav-item {
        background-color: rgba(20, 20, 40, 0.6);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 10px;
        margin: 0 5px;
        transition: background-color 0.3s ease;
    }
    .nav-item:hover {
        background-color: rgba(106, 13, 173, 0.5); /* Lighter purple on hover */
    }
    .nav-link {
        color: #f0f0f0;
        font-weight: 500;
        border-radius: 10px;
    }
    .nav-link.active {
        background-color: #6a0dad; /* Vibrant purple for active tab */
        color: #ffffff;
        font-weight: bold;
    }
    /* --- End of option-menu styling --- */

    /* Chat Messages (Bubbles) */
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
    
    .stChatMessage.user {
        background-color: #6a0dad; /* Vibrant purple */
        color: white;
        margin-left: auto;
    }
    .stChatMessage.assistant {
        background-color: #2b2b4b; /* Deep indigo */
        color: #f0f0f0;
        margin-right: auto;
    }
    
    /* Chat Input Styling */
    .stChatInput > div[data-baseweb="base-input"] {
        background-color: rgba(20, 20, 40, 0.8);
        border-radius: 25px;
        border: 1px solid #6a0dad;
        color: #ffffff;
    }
    .stChatInput textarea {
        color: #ffffff !important;
    }
    </style>
    """,
    unsafe_allow_html=True
)

# --- App Logic ---

st.title("🔮 AI Career Assistant")

# --- CONTROLS REPLACED WITH BAR-STYLE MENU ---
assistant_choice = option_menu(
    menu_title=None,  # Hides the menu title
    options=["Resume Builder", "Interview Prep"],
    icons=["file-earmark-person-fill", "chat-dots-fill"],  # Added some nice icons
    orientation="horizontal",
)

# Determine model and system prompt based on the user's header choice
if assistant_choice == "Resume Builder":
    model_to_use = "llama3.1"
    assistant_title = "Llama Resume Builder"
    system_prompt = (
        "You are a helpful and expert resume writing assistant. "
        "Offer specific advice on resumes. "
        "If the question is not related to resumes, politely respond: "
        "'I am here to help with resume questions only.'"
    )
    chat_history_key = "messages_llama"
else:
    model_to_use = "mistral"
    assistant_title = "Mistral Interview Prep"
    system_prompt = (
        "You are a helpful and expert interview preparation assistant. "
        "Offer specific advice on interviews. "
        "If the question is not related to interviews, politely respond: "
        "'I am here to help you prepare for your interviews only.'"
    )
    chat_history_key = "messages_mistral"

# Separator line for clean UI
st.markdown("---")

# Main chat interface
st.header(f"Chatting with: **{assistant_title}**")

# Initialize chat history
if chat_history_key not in st.session_state:
    st.session_state[chat_history_key] = [
        {"role": "assistant", "content": f"Hello! I am your {assistant_title}. How can I assist you today?"}
    ]

# Display chat messages from history
for message in st.session_state[chat_history_key]:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])

# React to user input
if prompt := st.chat_input("💬 Ask me anything..."):
    # Add user message to chat history and display it
    st.session_state[chat_history_key].append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.markdown(prompt)

    # Get a streaming response from the LLM and display it
    with st.chat_message("assistant"):
        response_placeholder = st.empty()
        full_response = ""
        # Stream tokens one by one
        for token in stream_ollama(prompt, model_to_use, system_prompt):
            full_response += token
            response_placeholder.markdown(full_response + "▌") 
        response_placeholder.markdown(full_response)
    
    # Add the final assistant response to chat history
    st.session_state[chat_history_key].append({"role": "assistant", "content": full_response})
