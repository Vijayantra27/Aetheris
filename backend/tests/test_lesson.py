from .conftest import client


def test_generate_lesson():

    response = client.post(
        "/lesson/generate",
        json={
            "topic": "Machine Learning"
        }
    )

    assert response.status_code == 200