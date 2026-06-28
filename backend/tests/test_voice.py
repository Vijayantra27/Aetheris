from .conftest import client


def test_voice():

    response = client.get("/voice/")

    assert response.status_code == 200