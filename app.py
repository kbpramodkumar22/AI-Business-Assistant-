
import streamlit as st
from ai_engine import ask_ai

st.set_page_config(
    page_title="AI Business Assistant",
    page_icon="🤖"
)

st.title("🤖 AI Business Assistant")
st.caption("Your AI-powered business growth partner")

# Initialize chat history
if "messages" not in st.session_state:
    st.session_state.messages = []

# Display previous messages
for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.write(message["content"])

# Accept new user message
question = st.chat_input("Ask your business question...")

if question:

    # Display user message
    st.session_state.messages.append({
        "role": "user",
        "content": question
    })

    with st.chat_message("user"):
        st.write(question)

    # Generate AI response
    with st.chat_message("assistant"):
        with st.spinner("Thinking..."):
            try:
                answer = ask_ai(question)
                st.write(answer)

                st.session_state.messages.append({
                    "role": "assistant",
                    "content": answer
                })

            except Exception as e:
                st.error(f"Error: {e}")
