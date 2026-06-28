from .conftest import client


def test_memory():

    response = client.get("/memory/")

    assert response.status_code == 200